import type { Interview, InsertInterview } from "@shared/schema";

export interface IStorage {
  createInterview(data: Omit<InsertInterview, 'id' | 'createdAt' | 'updatedAt'>): Promise<Interview>;
  getInterview(id: number): Promise<Interview | null>;
  updateInterview(id: number, updates: Partial<Interview>): Promise<Interview | null>;
  listInterviews(): Promise<Interview[]>;
}

class MemStorage implements IStorage {
  private interviews: Interview[] = [];
  private nextId = 1;

  async createInterview(data: Omit<InsertInterview, 'id' | 'createdAt' | 'updatedAt'>): Promise<Interview> {
    const now = new Date();
    const interview: Interview = {
      id: this.nextId++,
      ...data,
      interviewType: data.interviewType || null,
      duration: data.duration || null,
      additionalContext: data.additionalContext || null,
      status: 'uploading',
      transcription: null,
      analysis: null,
      createdAt: now,
      updatedAt: now,
    };
    this.interviews.push(interview);
    return interview;
  }

  async getInterview(id: number): Promise<Interview | null> {
    return this.interviews.find(i => i.id === id) || null;
  }

  async updateInterview(id: number, updates: Partial<Interview>): Promise<Interview | null> {
    const index = this.interviews.findIndex(i => i.id === id);
    if (index === -1) return null;

    this.interviews[index] = {
      ...this.interviews[index],
      ...updates,
      updatedAt: new Date(),
    };
    return this.interviews[index];
  }

  async listInterviews(): Promise<Interview[]> {
    return [...this.interviews];
  }
}

export const storage = new MemStorage();