import express, { Application, Request, Response, NextFunction } from "express";
import cors from "cors";
import extractRouter from "./routes/extract";

// ─── App Setup ────────────────────────────────────────────────────────────────

const app: Application = express();
const PORT = process.env.PORT ?? 4000;

// ── Middleware ────────────────────────────────────────────────────────────────

app.use(cors()); // Allow requests from the Next.js frontend (localhost:3000)
app.use(express.json({ limit: "1mb" }));

// ── Routes ────────────────────────────────────────────────────────────────────

app.get("/", (_req: Request, res: Response) => {
  res.json({ message: "Structured Data Extractor API is running 🚀" });
});

app.use("/api", extractRouter);

// ── 404 Handler ───────────────────────────────────────────────────────────────

app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: "Route not found." });
});

// ── Global Error Handler ──────────────────────────────────────────────────────

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error("[Error]", err.message);
  res.status(500).json({ error: "Internal server error." });
});

// ── Start Server ──────────────────────────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`✅ Server listening on http://localhost:${PORT}`);
  console.log(`   POST http://localhost:${PORT}/api/extract`);
});
