import OpenAI from "openai";
import fs from "fs";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key"
});

export interface TranscriptionResult {
  text: string;
  duration: number;
}

export interface IntervieweeAnalysis {
  overallScore: number;
  strengths: Array<{
    title: string;
    description: string;
  }>;
  improvements: Array<{
    title: string;
    description: string;
  }>;
  actionableTips: Array<{
    title: string;
    description: string;
  }>;
}

export interface RecruiterAnalysis {
  coverageScore: number;
  depthScore: number;
  followUpScore: number;
  coveredWell: Array<{
    title: string;
    description: string;
  }>;
  missedOpportunities: Array<{
    title: string;
    description: string;
  }>;
  suggestedQuestions: Array<{
    category: string;
    question: string;
  }>;
  candidateAssessment: {
    technicalSkills: "strong" | "moderate" | "weak" | "unknown";
    communication: "strong" | "moderate" | "weak" | "unknown";
    culturalFit: "strong" | "moderate" | "weak" | "unknown";
    recommendation: string;
  };
}

export async function transcribeAudio(audioFilePath: string): Promise<TranscriptionResult> {
  try {
    const audioReadStream = fs.createReadStream(audioFilePath);

    const transcription = await openai.audio.transcriptions.create({
      file: audioReadStream,
      model: "whisper-1",
    });

    // Estimate duration based on transcription length (rough approximation)
    const estimatedDuration = Math.ceil(transcription.text.length / 150); // ~150 characters per minute of speech

    return {
      text: transcription.text,
      duration: estimatedDuration,
    };
  } catch (error) {
    throw new Error("Failed to transcribe audio: " + (error as Error).message);
  }
}

export async function analyzeInterviewForInterviewee(
  transcription: string,
  context?: string
): Promise<IntervieweeAnalysis> {
  try {
    const prompt = `
Analyze the following interview transcription from an INTERVIEWEE's perspective. Provide detailed feedback to help them improve.

${context ? `Additional Context: ${context}` : ''}

Interview Transcription:
${transcription}

Please provide your analysis in the following JSON format:
{
  "overallScore": number (1-10),
  "strengths": [
    {
      "title": "string",
      "description": "string"
    }
  ],
  "improvements": [
    {
      "title": "string", 
      "description": "string"
    }
  ],
  "actionableTips": [
    {
      "title": "string",
      "description": "string"
    }
  ]
}

Focus on:
- Communication effectiveness and clarity
- Answer structure and completeness
- Technical knowledge demonstration
- Confidence and engagement
- Use of specific examples
- Areas for improvement with actionable advice
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are an expert interview coach specializing in helping candidates improve their interview performance. Provide constructive, actionable feedback."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    return {
      overallScore: Math.max(1, Math.min(10, result.overallScore || 5)),
      strengths: result.strengths || [],
      improvements: result.improvements || [],
      actionableTips: result.actionableTips || [],
    };
  } catch (error) {
    throw new Error("Failed to analyze interview for interviewee: " + (error as Error).message);
  }
}

export async function analyzeInterviewForRecruiter(
  transcription: string,
  context?: string
): Promise<RecruiterAnalysis> {
  try {
    const prompt = `
Analyze the following interview transcription from a RECRUITER's perspective. Identify what was covered well, missed opportunities, and suggestions for improvement.

${context ? `Additional Context: ${context}` : ''}

Interview Transcription:
${transcription}

Please provide your analysis in the following JSON format:
{
  "coverageScore": number (0-100),
  "depthScore": number (1-10),
  "followUpScore": number (1-10),
  "coveredWell": [
    {
      "title": "string",
      "description": "string"
    }
  ],
  "missedOpportunities": [
    {
      "title": "string",
      "description": "string"
    }
  ],
  "suggestedQuestions": [
    {
      "category": "string",
      "question": "string"
    }
  ],
  "candidateAssessment": {
    "technicalSkills": "strong|moderate|weak|unknown",
    "communication": "strong|moderate|weak|unknown", 
    "culturalFit": "strong|moderate|weak|unknown",
    "recommendation": "string"
  }
}

Focus on:
- Interview coverage and thoroughness
- Question quality and depth
- Follow-up opportunities missed
- Areas not explored (cultural fit, motivation, problem-solving)
- Suggested questions for better assessment
- Overall candidate evaluation based on available information
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are an expert hiring manager and interview coach specializing in helping recruiters improve their interviewing effectiveness and candidate assessment."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    return {
      coverageScore: Math.max(0, Math.min(100, result.coverageScore || 50)),
      depthScore: Math.max(1, Math.min(10, result.depthScore || 5)),
      followUpScore: Math.max(1, Math.min(10, result.followUpScore || 5)),
      coveredWell: result.coveredWell || [],
      missedOpportunities: result.missedOpportunities || [],
      suggestedQuestions: result.suggestedQuestions || [],
      candidateAssessment: {
        technicalSkills: result.candidateAssessment?.technicalSkills || "unknown",
        communication: result.candidateAssessment?.communication || "unknown",
        culturalFit: result.candidateAssessment?.culturalFit || "unknown",
        recommendation: result.candidateAssessment?.recommendation || "Insufficient data for assessment.",
      },
    };
  } catch (error) {
    throw new Error("Failed to analyze interview for recruiter: " + (error as Error).message);
  }
}
