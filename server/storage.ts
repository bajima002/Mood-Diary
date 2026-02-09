import {
  users,
  moodEntries,
  feedback,
  type User,
  type InsertUser,
  type MoodEntry,
  type InsertMoodEntry,
  type Feedback,
  type InsertFeedback,
  type MoodEntryResponse,
  type DashboardStatsResponse,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, sql, gte } from "drizzle-orm";
import { subDays } from "date-fns";

export interface IStorage {
  // User operations (delegated to auth module mostly, but kept here for interface consistency if needed)
  getUser(id: string): Promise<User | undefined>;
  
  // Mood operations
  createMoodEntry(entry: InsertMoodEntry): Promise<MoodEntry>;
  getMoodEntries(userId: string): Promise<MoodEntry[]>;
  getMoodStats(userId: string): Promise<DashboardStatsResponse>;
  
  // Feedback operations
  createFeedback(entry: InsertFeedback): Promise<Feedback>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async createMoodEntry(entry: InsertMoodEntry): Promise<MoodEntry> {
    const [newEntry] = await db.insert(moodEntries).values(entry).returning();
    return newEntry;
  }

  async getMoodEntries(userId: string): Promise<MoodEntry[]> {
    return await db
      .select()
      .from(moodEntries)
      .where(eq(moodEntries.userId, userId))
      .orderBy(desc(moodEntries.createdAt));
  }

  async getMoodStats(userId: string): Promise<DashboardStatsResponse> {
    const entries = await this.getMoodEntries(userId);
    const totalEntries = entries.length;

    const moodCounts: Record<string, number> = {};
    entries.forEach((entry) => {
      moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
    });

    const recentMoods = entries.slice(0, 5);

    return {
      totalEntries,
      moodCounts,
      recentMoods,
    };
  }

  async createFeedback(entry: InsertFeedback): Promise<Feedback> {
    const [newFeedback] = await db.insert(feedback).values(entry).returning();
    return newFeedback;
  }
}

export const storage = new DatabaseStorage();
