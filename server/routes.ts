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
  
  // Trading Card Routes
  
  // GET all trading cards
  app.get("/api/cards", async (req, res) => {
    try {
      const cards = await storage.getAllTradingCards();
      res.json(cards);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch trading cards" });
    }
  });
  
  // GET cards by theme
  app.get("/api/cards/theme/:theme", async (req, res) => {
    try {
      const theme = req.params.theme;
      const cards = await storage.getTradingCardsByTheme(theme);
      res.json(cards);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch cards by theme" });
    }
  });
  
  // GET random cards (for story completion rewards)
  app.get("/api/cards/random", async (req, res) => {
    try {
      const count = req.query.count ? parseInt(req.query.count as string) : 3;
      const theme = req.query.theme as string | undefined;
      
      const randomCards = await storage.getRandomTradingCards(count, theme);
      res.json(randomCards);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch random cards" });
    }
  });
  
  // GET trading card by ID
  app.get("/api/cards/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid card ID" });
      }
      
      const card = await storage.getTradingCardById(id);
      if (!card) {
        return res.status(404).json({ message: "Card not found" });
      }
      
      res.json(card);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch card" });
    }
  });
  
  // POST to add card to user collection (claim a card)
  app.post("/api/user/:userId/cards", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      if (isNaN(userId)) {
        return res.status(400).json({ message: "Invalid user ID" });
      }
      
      // Validate request body to make sure it has cardId
      const { cardId, fromStoryId } = req.body;
      if (!cardId || isNaN(parseInt(cardId))) {
        return res.status(400).json({ message: "Invalid card ID in request body" });
      }
      
      // First check if the card exists
      const cardExists = await storage.getTradingCardById(parseInt(cardId));
      if (!cardExists) {
        return res.status(404).json({ message: "Card not found" });
      }
      
      // Add to the user's collection
      const userCard = await storage.addCardToUserCollection({
        userId,
        cardId: parseInt(cardId),
        fromStoryId: fromStoryId ? parseInt(fromStoryId) : null
      });
      
      res.status(201).json(userCard);
    } catch (error) {
      res.status(500).json({ message: "Failed to add card to collection" });
    }
  });
  
  // GET user's card collection
  app.get("/api/user/:userId/cards", async (req, res) => {
    try {
      const userId = parseInt(req.params.userId);
      if (isNaN(userId)) {
        return res.status(400).json({ message: "Invalid user ID" });
      }
      
      const cards = await storage.getUserCardCollection(userId);
      res.json(cards);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user card collection" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
