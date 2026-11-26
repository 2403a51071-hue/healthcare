import express from 'express';
import { existsSync } from 'fs';
import { dirname, join, resolve } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const distDir = resolve(__dirname, 'dist');
const publicDir = resolve(__dirname, 'public');

app.use(express.json());

// Basic health-check endpoint for the Express server
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'HealthConnect Smart Healthcare Portal',
    mode: existsSync(distDir) ? 'production-dist' : 'development-api',
    timestamp: new Date().toISOString(),
  });
});

// Serve static assets from public/
app.use(express.static(publicDir));

// Serve built production frontend when dist/ exists
if (existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('/', (_req, res) => {
    res.sendFile(join(distDir, 'index.html'));
  });
} else {
  app.get('/', (_req, res) => {
    res.send(`
      <!doctype html>
      <html lang="en">
        <head><meta charset="utf-8"><title>HealthConnect Server</title></head>
        <body style="font-family: Inter, system-ui, sans-serif; padding: 2rem; background: #F8FAFC; color: #1E293B;">
          <h1>HealthConnect Express Server</h1>
          <p>Express API is running on port ${PORT}.</p>
          <p>In development mode, open the Vite frontend at <a href="http://localhost:5173">http://localhost:5173</a>.</p>
          <p>Or run <code>npm run build</code> to serve the compiled site directly from Express.</p>
        </body>
      </html>
    `);
  });
}

app.listen(PORT, () => {
  console.log(`HealthConnect Express server listening on http://localhost:${PORT}`);
});
