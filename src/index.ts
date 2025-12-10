import createApp from "./lib/create-app";
import { cors } from "hono/cors";
import configureOpenAPI from "./lib/configure-open-api";
import { db } from "./db";
import { sql } from "drizzle-orm/sql/sql";
import tabaaniRouter from "./api/tabaani";
import eventsRouter from "./api/events";
import tourismRouter from "./api/tourism";
import seedRouter from "./api/seed";

const app = createApp();
// Apply CORS middleware
app.use(
  "*",
  cors({
    origin: "*",
    credentials: true,
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
    allowHeaders: ["Content-Type", "Authorization", "Cookie"],
    exposeHeaders: ["Set-Cookie"],
  })
);
configureOpenAPI(app);
// Health check
app.get("/health", async (c) => {
  const checks = {
    status: "ok",
    timestamp: new Date().toISOString(),
    database: "unknown",
  };

  try {
    // Test database connection
    await db.execute(sql`SELECT current_timestamp`);
    checks.database = "connected";

    return c.json(checks);
  } catch (error) {
    checks.status = "degraded";
    checks.database = "disconnected";

    return c.json(
      {
        ...checks,
        error:
          error instanceof Error ? error.message : "Database connection failed",
      },
      503
    );
  }
});

// API Routes
app.route("/api/tabaani", tabaaniRouter);
app.route("/api/events", eventsRouter);
app.route("/api/tourism", tourismRouter);
app.route("/api/seed", seedRouter);

app.get("/", (c) => {
  return c.text("OK");
});

export default app;
