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
