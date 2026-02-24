import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup authentication
  await setupAuth(app);
  registerAuthRoutes(app);

  app.get(api.profile.get.path, async (req, res) => {
    let profile = await storage.getProfile();
    if (!profile) {
      // Return empty default instead of 404 so UI can render
      profile = {
        id: 0,
        name: "Welcome to My Portfolio",
        bio: "I'm a developer building awesome things. Log in as admin to edit this profile.",
        githubUrl: "",
        linkedinUrl: "",
        updatedAt: new Date()
      };
    }
    res.json(profile);
  });

  app.put(api.profile.update.path, isAuthenticated, async (req, res) => {
    try {
      const input = api.profile.update.input.parse(req.body);
      const updated = await storage.upsertProfile(input);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Seed database
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const profile = await storage.getProfile();
  if (!profile) {
    await storage.upsertProfile({
      name: "Your Name",
      bio: "This is your about me section. Log in to edit it.",
      githubUrl: "https://github.com",
      linkedinUrl: "https://linkedin.com"
    });
  }
}
