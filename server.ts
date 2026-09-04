import express from "express";
import path from "path";
import fs from "fs";

async function startServer() {
  const app = express();
  const PORT = 3000;
  const isProduction = process.env.NODE_ENV === "production";

  // Liveness, readiness, and health probes for Cloud Run and reverse proxies
  app.get(["/api/health", "/healthz", "/_health", "/health"], (req, res) => {
    res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Serve static public assets (downloads, diagrams, icons)
  const publicDir = path.join(process.cwd(), "public");
  if (fs.existsSync(publicDir)) {
    app.use(express.static(publicDir));
  }

  // Direct ZIP download route for class 10 science figures & diagrams pack
  app.get("/api/download/diagrams-zip", (req, res) => {
    const zipPath = path.join(process.cwd(), "public", "downloads", "class_10_science_diagrams_and_figures.zip");
    const distZipPath = path.join(process.cwd(), "dist", "downloads", "class_10_science_diagrams_and_figures.zip");
    const targetFile = fs.existsSync(zipPath) ? zipPath : distZipPath;

    if (fs.existsSync(targetFile)) {
      res.download(targetFile, "class_10_science_diagrams_and_figures.zip");
    } else {
      res.status(404).json({ error: "Diagrams ZIP file not found" });
    }
  });

  // Client Application serving
  const distPath = path.join(process.cwd(), "dist");
  const hasBuiltDist = fs.existsSync(path.join(distPath, "index.html"));

  if (isProduction || hasBuiltDist) {
    // Production mode: high-performance static asset serving
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  } else {
    // Development mode: Vite development server integration
    try {
      const { createServer: createViteServer } = await import("vite");
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: "spa",
      });
      app.use(vite.middlewares);
    } catch (err) {
      console.warn("Vite middleware initialization failed, checking for dist fallback:", err);
      if (hasBuiltDist) {
        app.use(express.static(distPath));
        app.get("*", (req, res) => {
          res.sendFile(path.join(distPath, "index.html"));
        });
      }
    }
  }

  // Primary application server - always listens on 3000 (Cloud Run / AI Studio reverse proxy targets this port)
  const primaryServer = app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT} (${isProduction ? "production" : "development"} mode)`);
  });

  primaryServer.on("error", (err: any) => {
    if (err.code === "EADDRINUSE") {
      console.warn(`Port ${PORT} is currently in use. Existing process may already be serving traffic.`);
    } else {
      console.error(`Error on primary port ${PORT}:`, err);
    }
  });

  // In standalone Cloud Run deployments without an Nginx reverse proxy, Cloud Run routes external traffic
  // directly to process.env.PORT (typically 8080). If PORT is provided and distinct from 3000,
  // we bind an auxiliary listener. If Nginx is already managing that port, EADDRINUSE is safely ignored.
  const externalPort = Number(process.env.PORT);
  if (externalPort && externalPort !== PORT) {
    try {
      const auxiliaryServer = app.listen(externalPort, "0.0.0.0", () => {
        console.log(`Auxiliary listener active on http://0.0.0.0:${externalPort}`);
      });
      auxiliaryServer.on("error", (err: any) => {
        if (err.code === "EADDRINUSE") {
          console.log(`Port ${externalPort} is managed by ingress reverse proxy (Nginx). Traffic will be routed to port ${PORT}.`);
        } else {
          console.warn(`Auxiliary port ${externalPort} notice:`, err?.message || err);
        }
      });
    } catch (auxErr) {
      console.log(`Auxiliary listener on port ${externalPort} bypassed:`, auxErr);
    }
  }
}

startServer().catch((error) => {
  console.error("Critical error starting server:", error);
});
