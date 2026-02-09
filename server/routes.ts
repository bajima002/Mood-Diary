import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Auth
  await setupAuth(app);
  registerAuthRoutes(app);

  // --- API Routes ---

  // Get Moods (Protected)
  app.get(api.moods.list.path, isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub; // From Replit Auth
      const moods = await storage.getMoodEntries(userId);
      res.json(moods);
    } catch (err) {
      console.error("Error fetching moods:", err);
      res.status(500).json({ message: "Failed to fetch moods" });
    }
  });

  // Create Mood (Protected)
  app.post(api.moods.create.path, isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const input = api.moods.create.input.parse(req.body);
      
      const moodEntry = await storage.createMoodEntry({
        ...input,
        userId,
      });

      res.status(201).json(moodEntry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      console.error("Error creating mood:", err);
      res.status(500).json({ message: "Failed to create mood entry" });
    }
  });

  // Get Stats (Protected)
  app.get(api.moods.stats.path, isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const stats = await storage.getMoodStats(userId);
      res.json(stats);
    } catch (err) {
      console.error("Error fetching stats:", err);
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  // Get Suggestion (Protected) - Uses AI
  app.post(api.moods.suggest.path, isAuthenticated, async (req, res) => {
    try {
      const { mood, note } = req.body;
      
      if (!mood) {
        return res.status(400).json({ message: "Mood is required" });
      }

      const prompt = `
        The user is feeling "${mood}".
        ${note ? `They added this note: "${note}".` : ""}
        
        Provide a helpful suggestion or advice to improve or maintain their mood. 
        If they are sad/angry, suggest ways to feel better (happy/cool).
        If they are happy, suggest ways to stay happy.
        
        Also recommend a specific action they can take right now.
        And suggest a color theme (hex code or CSS color name) that matches the mood or the desired mood shift.

        Return JSON format:
        {
          "suggestion": "...",
          "recommendedAction": "...",
          "themeColor": "..."
        }
      `;

      const completion = await openai.chat.completions.create({
        model: "gpt-5.2",
        messages: [
          { role: "system", content: "You are a helpful and empathetic mood assistant for college students. Keep responses concise and encouraging." },
          { role: "user", content: prompt }
        ],
        response_format: { type: "json_object" },
      });

      const responseContent = completion.choices[0].message.content;
      const aiResponse = JSON.parse(responseContent || "{}");

      res.json({
        suggestion: aiResponse.suggestion || "Take a deep breath and relax.",
        recommendedAction: aiResponse.recommendedAction || "Listen to some calming music.",
        themeColor: aiResponse.themeColor || "#ffffff",
      });

    } catch (err) {
      console.error("Error generating suggestion:", err);
      res.status(500).json({ message: "Failed to generate suggestion" });
    }
  });

  // Create Feedback (Public or Protected - usually better if protected to link to user, but requirement says 'customer feedback' implies user)
  // Let's allow it for authenticated users or anonymous if we wanted, but schema has userId.
  // We'll make it protected for now as it's 'after login'.
  app.post(api.feedback.create.path, isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const input = api.feedback.create.input.parse(req.body);
      
      const feedbackEntry = await storage.createFeedback({
        ...input,
        userId,
      });

      res.status(201).json(feedbackEntry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      console.error("Error sending feedback:", err);
      res.status(500).json({ message: "Failed to send feedback" });
    }
  });

  return httpServer;
}
