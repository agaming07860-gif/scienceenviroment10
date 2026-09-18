import express from "express";
import path from "path";
import fs from "fs";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Accurately determine production mode
  const hasBuiltDist = fs.existsSync(path.join(process.cwd(), "dist", "index.html"));
  const isCjsBundle = typeof __filename !== "undefined" && __filename.includes("dist");
  const isProduction = process.env.NODE_ENV === "production" || isCjsBundle || (hasBuiltDist && process.env.NODE_ENV !== "development");

  // Health and readiness probes for Cloud Run and reverse proxy routing
  app.get(["/api/health", "/healthz", "/_health", "/health"], (req, res) => {
    res.status(200).json({ status: "ok", mode: isProduction ? "production" : "development" });
  });

  // Serve static public assets (downloads, diagrams, icons)
  const publicDir = path.join(process.cwd(), "public");
  if (fs.existsSync(publicDir)) {
    app.use(express.static(publicDir));
  }

  // Client Application serving
  if (!isProduction) {
    // Development mode: Vite development server integration
    try {
      const { createServer: createViteServer } = await import("vite");
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: "spa",
      });
      app.use(vite.middlewares);
    } catch (err) {
      console.error("Vite middleware initialization failed:", err);
    }
  } else {
    // Production mode: high-performance static asset serving
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      const indexPath = path.join(distPath, "index.html");
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath, (err) => {
          if (err && !res.headersSent) {
            res.status(500).send("Error serving application index");
          }
        });
      } else {
        res.status(404).send("Application build files not found.");
      }
    });
  }

  // Primary application server - always binds strictly to 0.0.0.0:3000 per AI Studio & Cloud Run proxy specifications
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT} (${isProduction ? "production" : "development"} mode)`);
  });
}

startServer().catch((error) => {
  console.error("Critical error starting server:", error);
});
