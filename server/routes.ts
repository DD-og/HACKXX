import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertRegistrationSchema, insertContactMessageSchema, insertNewsletterSubscriptionSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Registration endpoints
  app.post("/api/registrations", async (req, res) => {
    try {
      const validatedData = insertRegistrationSchema.parse(req.body);
      
      // Check if email already exists
      const existingRegistration = await storage.getRegistrationByEmail(validatedData.email);
      if (existingRegistration) {
        return res.status(400).json({ message: "Email already registered" });
      }
      
      const registration = await storage.createRegistration(validatedData);
      res.json(registration);
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Registration failed" });
    }
  });

  app.get("/api/registrations/count", async (req, res) => {
    try {
      const count = await storage.getRegistrationCount();
      res.json({ count });
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to get registration count" });
    }
  });

  // Contact message endpoints
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactMessageSchema.parse(req.body);
      const message = await storage.createContactMessage(validatedData);
      res.json({ message: "Message sent successfully", id: message.id });
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Failed to send message" });
    }
  });

  // Newsletter subscription endpoints
  app.post("/api/newsletter/subscribe", async (req, res) => {
    try {
      const validatedData = insertNewsletterSubscriptionSchema.parse(req.body);
      
      // Check if email already subscribed
      const existingSubscription = await storage.getNewsletterSubscriptionByEmail(validatedData.email);
      if (existingSubscription) {
        return res.status(400).json({ message: "Email already subscribed to newsletter" });
      }
      
      await storage.createNewsletterSubscription(validatedData);
      res.json({ message: "Successfully subscribed to newsletter" });
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Failed to subscribe" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
