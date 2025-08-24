import { pgTable, serial, text, integer, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const userRoleEnum = pgEnum('user_role', ['interviewee', 'recruiter']);
export const statusEnum = pgEnum('status', ['uploading', 'processing', 'completed', 'error']);

export const interviews = pgTable("interviews", {
  id: serial("id").primaryKey(),
  filename: text("filename").notNull(),
  originalName: text("original_name").notNull(),
  fileSize: integer("file_size").notNull(),
  mimeType: text("mime_type").notNull(),
  userRole: userRoleEnum("user_role").notNull(),
  interviewType: text("interview_type"),
  duration: integer("duration"),
  additionalContext: text("additional_context"),
  transcription: text("transcription"),
  analysis: text("analysis"),
  status: statusEnum("status").notNull().default('uploading'),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const uploadInterviewSchema = createInsertSchema(interviews).omit({
  id: true,
  filename: true,
  originalName: true,
  fileSize: true,
  mimeType: true,
  transcription: true,
  analysis: true,
  status: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  // Allow string inputs that can be converted to numbers for duration
  duration: z.union([
    z.string().optional().transform((val) => val ? parseInt(val, 10) : undefined),
    z.number().optional()
  ]).optional(),
});

export type UploadInterview = z.infer<typeof uploadInterviewSchema>;
export type Interview = typeof interviews.$inferSelect;
export type InsertInterview = typeof interviews.$inferInsert;