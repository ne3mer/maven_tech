import cors from "cors";
import express, { type Request, type Response } from "express";
import { env } from "./config/env";

const app = express();

app.use(
  cors({
    origin: env.clientOrigin,
  })
);
app.use(express.json());

app.get("/api/health", (_req: Request, res: Response) => {
  res.status(200).json({
    status: "ok",
    service: "maven-tech-server",
    environment: env.nodeEnv,
    timestamp: new Date().toISOString(),
  });
});

app.listen(env.port, () => {
  console.log(`[maven-tech-server] Listening on http://localhost:${env.port}`);
});
