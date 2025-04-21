import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { storyRequestSchema } from "@shared/schema";
import { z } from "zod";
import { generateStory } from "@shared/story-generator";

export async function registerRoutes(app: Express): Promise<Server> {
  // put application routes here
  // prefix all routes with /api

  // GET featured stories
  app.get("/api/stories/featured", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 3;
      const stories = await storage.getFeaturedStories(limit);
      res.json(stories);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch featured stories" });
    }
  });
  
  // GET story by ID
  app.get("/api/stories/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid story ID" });
      }
      
      const story = await storage.getStoryById(id);
      if (!story) {
        return res.status(404).json({ message: "Story not found" });
      }
      
      res.json(story);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch story" });
    }
  });
  
  // POST generate new story
  app.post("/api/stories/generate", async (req, res) => {
    try {
      // Validate request body against schema
      const validatedData = storyRequestSchema.parse(req.body);
      
      // Generate story based on inputs
      const generatedStory = generateStory(validatedData);
      
      // Save to storage
      const savedStory = await storage.createStory(generatedStory);
      
      res.status(201).json(savedStory);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Invalid story request data", 
          errors: error.errors 
        });
      }
      res.status(500).json({ message: "Failed to generate story" });
    }
  });
  
  // GET all stories
  app.get("/api/stories", async (req, res) => {
    try {
      const stories = await storage.getAllStories();
      res.json(stories);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch stories" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
