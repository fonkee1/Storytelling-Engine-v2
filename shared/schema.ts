import { pgTable, text, serial, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Story schema
export const stories = pgTable("stories", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  childName: text("child_name").notNull(),
  favoriteAngel: text("favorite_angel"),
  favoritePrayer: text("favorite_prayer"),
  storyTheme: text("story_theme").notNull(),
  messageValue: text("message_value"),
  suggestedMusic: jsonb("suggested_music").$type<string[]>(),
  createdAt: text("created_at").notNull(),
});

export const insertStorySchema = createInsertSchema(stories).omit({
  id: true,
  createdAt: true,
});

export type InsertStory = z.infer<typeof insertStorySchema>;
export type Story = typeof stories.$inferSelect;

// Story generation request schema
export const storyRequestSchema = z.object({
  childName: z.string().min(1, "Child's name is required"),
  favoriteAngel: z.string().optional(),
  favoritePrayer: z.string().optional(),
  storyTheme: z.string().min(1, "Story theme is required"),
  messageValue: z.string().optional(),
});

export type StoryRequest = z.infer<typeof storyRequestSchema>;

// Trading Card schema
export const tradingCards = pgTable("trading_cards", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  rarity: text("rarity").notNull(),
  cardType: text("card_type").notNull(), // saint, angel, bible_hero
  achievements: jsonb("achievements").$type<string[]>(),
  pointValue: integer("point_value").notNull(),
  themeAssociation: text("theme_association").notNull(), // Which story theme it belongs to
  createdAt: text("created_at").notNull(),
});

export const insertTradingCardSchema = createInsertSchema(tradingCards).omit({
  id: true,
  createdAt: true,
});

export type InsertTradingCard = z.infer<typeof insertTradingCardSchema>;
export type TradingCard = typeof tradingCards.$inferSelect;

// User card collection schema
export const userCards = pgTable("user_cards", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(), // Reference to user
  cardId: integer("card_id").notNull(), // Reference to trading card
  acquiredAt: text("acquired_at").notNull(),
  fromStoryId: integer("from_story_id"), // Which story completion earned this card
});

export const insertUserCardSchema = createInsertSchema(userCards).omit({
  id: true,
  acquiredAt: true,
});

export type InsertUserCard = z.infer<typeof insertUserCardSchema>;
export type UserCard = typeof userCards.$inferSelect;

// Card selection offer schema - represents the 3 cards offered after story completion
export const cardSelectionSchema = z.object({
  storyId: z.number(),
  cards: z.array(z.number()), // Array of 3 card IDs
});

export type CardSelectionRequest = z.infer<typeof cardSelectionSchema>;

// Card selection response schema
export const cardSelectionResponseSchema = z.object({
  cardId: z.number(),
});

export type CardSelectionResponse = z.infer<typeof cardSelectionResponseSchema>;
