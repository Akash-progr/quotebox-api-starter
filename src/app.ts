import express from "express";
import type { Quote } from "./types";

const app = express();

app.use(express.json());

const quotes: Quote[] = [];

app.get("/health", (_req, res) => {
  return res.status(200).json({
    status: "ok"
  });
});

app.get("/quotes", (_req, res) => {
  return res.status(200).json(quotes);
});

app.post("/quotes", (req, res) => {
  const rawText: unknown = req.body?.text;
  const text = typeof rawText === "string" ? rawText.trim() : "";

  if (!text) {
    return res.status(400).json({
      error: "text must be a non-empty string"
    });
  }

  const quote: Quote = {
    id: quotes.length + 1,
    text
  };

  quotes.push(quote);

  return res.status(201).json(quote);
});

app.use((_req, res) => {
  return res.status(404).json({
    error: "Route not found"
  });
});

export default app;