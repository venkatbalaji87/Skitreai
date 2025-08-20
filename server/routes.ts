import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { uploadInterviewSchema } from "@shared/schema";
import { transcribeAudio, analyzeInterviewForInterviewee, analyzeInterviewForRecruiter } from "./services/openai";
import multer from "multer";
import path from "path";
import fs from "fs";

const upload = multer({ 
  dest: 'uploads/',
  limits: {
    fileSize: 500 * 1024 * 1024, // 500MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['audio/webm', 'audio/m4a', 'video/webm'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only WebM and M4A files are allowed'));
    }
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Upload interview file
  app.post('/api/interviews/upload', upload.single('file'), async (req, res) => {
    try {
      console.log('Upload request received');
      console.log('Headers:', req.headers);
      console.log('Body:', req.body);
      console.log('File:', req.file);
      
      if (!req.file) {
        console.log('No file found in request');
        return res.status(400).json({ message: 'No file uploaded' });
      }

      const validationResult = uploadInterviewSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          message: 'Invalid form data', 
          errors: validationResult.error.errors 
        });
      }

      const { userRole, interviewType, duration, additionalContext } = validationResult.data;

      const interview = await storage.createInterview({
        filename: req.file.filename,
        originalName: req.file.originalname,
        fileSize: req.file.size,
        mimeType: req.file.mimetype,
        userRole,
        interviewType: interviewType || null,
        duration: duration || null,
        additionalContext: additionalContext || null,
      });

      res.json({ 
        message: 'File uploaded successfully',
        interviewId: interview.id
      });

      // Process in background
      processInterview(interview.id, req.file.path);
      
    } catch (error) {
      console.error('Upload error:', error);
      res.status(500).json({ message: 'Failed to upload file' });
    }
  });

  // Get interview status and results
  app.get('/api/interviews/:id', async (req, res) => {
    try {
      const interview = await storage.getInterview(req.params.id);
      if (!interview) {
        return res.status(404).json({ message: 'Interview not found' });
      }

      res.json(interview);
    } catch (error) {
      console.error('Get interview error:', error);
      res.status(500).json({ message: 'Failed to get interview' });
    }
  });

  // Get all interviews
  app.get('/api/interviews', async (req, res) => {
    try {
      const interviews = await storage.getAllInterviews();
      res.json(interviews);
    } catch (error) {
      console.error('Get interviews error:', error);
      res.status(500).json({ message: 'Failed to get interviews' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

async function processInterview(interviewId: string, filePath: string) {
  try {
    const interview = await storage.getInterview(interviewId);
    if (!interview) {
      console.error('Interview not found for processing:', interviewId);
      return;
    }

    // Update status to transcribing
    await storage.updateInterview(interviewId, { status: "transcribing" });

    // Transcribe audio
    const transcriptionResult = await transcribeAudio(filePath);
    
    // Update with transcription
    await storage.updateInterview(interviewId, { 
      transcription: transcriptionResult.text,
      status: "analyzing"
    });

    // Analyze based on user role
    let analysis;
    if (interview.userRole === "interviewee") {
      analysis = await analyzeInterviewForInterviewee(
        transcriptionResult.text, 
        interview.additionalContext || undefined
      );
    } else {
      analysis = await analyzeInterviewForRecruiter(
        transcriptionResult.text, 
        interview.additionalContext || undefined
      );
    }

    // Update with analysis results
    await storage.updateInterview(interviewId, { 
      analysis,
      status: "completed"
    });

    // Clean up uploaded file
    fs.unlink(filePath, (err) => {
      if (err) console.error('Failed to delete uploaded file:', err);
    });

    console.log('Interview processing completed:', interviewId);

  } catch (error) {
    console.error('Interview processing failed:', error);
    await storage.updateInterview(interviewId, { status: "failed" });
    
    // Clean up uploaded file on error
    fs.unlink(filePath, (err) => {
      if (err) console.error('Failed to delete uploaded file:', err);
    });
  }
}
