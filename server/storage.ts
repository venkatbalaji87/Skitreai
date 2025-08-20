import { type Interview, type InsertInterview } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getInterview(id: string): Promise<Interview | undefined>;
  createInterview(interview: InsertInterview): Promise<Interview>;
  updateInterview(id: string, updates: Partial<Interview>): Promise<Interview | undefined>;
  getAllInterviews(): Promise<Interview[]>;
}

export class MemStorage implements IStorage {
  private interviews: Map<string, Interview>;

  constructor() {
    this.interviews = new Map();
  }

  async getInterview(id: string): Promise<Interview | undefined> {
    return this.interviews.get(id);
  }

  async createInterview(insertInterview: InsertInterview): Promise<Interview> {
    const id = randomUUID();
    const now = new Date();
    const interview: Interview = { 
      ...insertInterview, 
      id,
      transcription: null,
      analysis: null,
      status: "uploaded",
      createdAt: now,
      updatedAt: now,
      interviewType: insertInterview.interviewType || null,
      duration: insertInterview.duration || null,
      additionalContext: insertInterview.additionalContext || null,
    };
    this.interviews.set(id, interview);
    return interview;
  }

  async updateInterview(id: string, updates: Partial<Interview>): Promise<Interview | undefined> {
    const existing = this.interviews.get(id);
    if (!existing) return undefined;

    const updated: Interview = { 
      ...existing, 
      ...updates, 
      updatedAt: new Date() 
    };
    this.interviews.set(id, updated);
    return updated;
  }

  async getAllInterviews(): Promise<Interview[]> {
    return Array.from(this.interviews.values());
  }
}

export const storage = new MemStorage();
