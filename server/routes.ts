import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all photos
  app.get("/api/photos", async (_req, res) => {
    try {
      const photos = await storage.getAllPhotos();
      res.json(photos);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch photos" });
    }
  });

  // Get photos by category
  app.get("/api/photos/category/:category", async (req, res) => {
    try {
      const { category } = req.params;
      const photos = await storage.getPhotosByCategory(category);
      res.json(photos);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch photos by category" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
