import { db } from "./db";
import { profiles, type Profile, type InsertProfile, type UpdateProfileRequest } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getProfile(): Promise<Profile | undefined>;
  upsertProfile(profile: UpdateProfileRequest): Promise<Profile>;
}

export class DatabaseStorage implements IStorage {
  async getProfile(): Promise<Profile | undefined> {
    const [profile] = await db.select().from(profiles).limit(1);
    return profile;
  }

  async upsertProfile(updates: UpdateProfileRequest): Promise<Profile> {
    const existing = await this.getProfile();
    if (existing) {
      const [updated] = await db.update(profiles)
        .set({ ...updates, updatedAt: new Date() })
        .where(eq(profiles.id, existing.id))
        .returning();
      return updated;
    } else {
      const [created] = await db.insert(profiles)
        .values({
          name: updates.name || "Your Name",
          bio: updates.bio || "Write something about yourself...",
          githubUrl: updates.githubUrl || "",
          linkedinUrl: updates.linkedinUrl || "",
        } as InsertProfile)
        .returning();
      return created;
    }
  }
}

export const storage = new DatabaseStorage();
