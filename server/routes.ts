import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage.js";
import { uploadInterviewSchema } from "@shared/schema";
import { transcribeAudio, analyzeInterviewForInterviewee, analyzeInterviewForRecruiter } from "./services/openai.js";
import multer from "multer";
import fs from "fs";

const upload = multer({ 
  dest: 'uploads/',
  limits: {
    fileSize: 500 * 1024 * 1024, // 500MB limit
  },
  fileFilter: (req, file, cb) => {
    console.log('File MIME type:', file.mimetype);
    console.log('File original name:', file.originalname);
    
    // Allow common audio and video formats for interview recordings
    const allowedTypes = [
      'audio/webm', 'audio/m4a', 'video/webm', 'audio/wav', 
      'audio/mp3', 'audio/mpeg', 'video/mp4', 'audio/mp4',
      'application/octet-stream' // Sometimes files are detected as this
    ];
    
    // Also check file extension as backup
    const allowedExtensions = ['.webm', '.m4a', '.wav', '.mp3', '.mp4'];
    const hasValidExtension = allowedExtensions.some(ext => 
      file.originalname.toLowerCase().endsWith(ext)
    );
    
    if (allowedTypes.includes(file.mimetype) || hasValidExtension) {
      cb(null, true);
    } else {
      cb(new Error(`File type ${file.mimetype} not allowed. Only WebM, M4A, WAV, MP3, and MP4 files are supported.`));
    }
  }
});

async function processInterview(interviewId: number, filePath: string) {
  try {
    console.log(`Processing interview ${interviewId}`);
    await storage.updateInterview(interviewId, { status: 'processing' });

    // Transcribe audio
    const transcription = await transcribeAudio(filePath);
    await storage.updateInterview(interviewId, { transcription });

    // Get interview details for analysis
    const interview = await storage.getInterview(interviewId);
    if (!interview) {
      throw new Error('Interview not found');
    }

    // Generate analysis based on user role
    let analysis: string;
    if (interview.userRole === 'interviewee') {
      analysis = await analyzeInterviewForInterviewee(
        transcription, 
        interview.interviewType, 
        interview.additionalContext
      );
    } else {
      analysis = await analyzeInterviewForRecruiter(
        transcription, 
        interview.interviewType, 
        interview.additionalContext
      );
    }

    await storage.updateInterview(interviewId, { 
      analysis, 
      status: 'completed' 
    });

    console.log(`Interview ${interviewId} processing completed`);
  } catch (error) {
    console.error(`Processing error for interview ${interviewId}:`, error);
    await storage.updateInterview(interviewId, { 
      status: 'error',
      analysis: 'Failed to process interview. Please try again.' 
    });
  } finally {
    // Clean up uploaded file
    try {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    } catch (error) {
      console.error('Error cleaning up file:', error);
    }
  }
}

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
        console.log('Validation errors:', validationResult.error.errors);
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
      const id = parseInt(req.params.id);
      const interview = await storage.getInterview(id);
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
      const interviews = await storage.listInterviews();
      res.json(interviews);
    } catch (error) {
      console.error('Get interviews error:', error);
      res.status(500).json({ message: 'Failed to get interviews' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}