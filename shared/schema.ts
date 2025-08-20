import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const interviews = pgTable("interviews", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  filename: text("filename").notNull(),
  originalName: text("original_name").notNull(),
  fileSize: integer("file_size").notNull(),
  mimeType: text("mime_type").notNull(),
  userRole: text("user_role").notNull(), // 'interviewee' | 'recruiter'
  interviewType: text("interview_type"),
  duration: text("duration"),
  additionalContext: text("additional_context"),
  transcription: text("transcription"),
  analysis: jsonb("analysis"),
  status: text("status").notNull().default("uploaded"), // 'uploaded' | 'transcribing' | 'analyzing' | 'completed' | 'failed'
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertInterviewSchema = createInsertSchema(interviews).pick({
  filename: true,
  originalName: true,
  fileSize: true,
  mimeType: true,
  userRole: true,
  interviewType: true,
  duration: true,
  additionalContext: true,
});

export const uploadInterviewSchema = z.object({
  userRole: z.enum(["interviewee", "recruiter"]),
  interviewType: z.string().optional(),
  duration: z.string().optional(),
  additionalContext: z.string().optional(),
});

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

export type InsertInterview = z.infer<typeof insertInterviewSchema>;
export type Interview = typeof interviews.$inferSelect;
export type UploadInterviewData = z.infer<typeof uploadInterviewSchema>;
