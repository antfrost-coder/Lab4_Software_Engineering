/**
 * Express app configuration.
 * Responsibilities:
 *  - Base routes (/, /health)
 *  - Auto-mount all routers in src/routes/auto/*.route.js
 *  - Global error handler (consistent JSON for errors)
 */
import express from 'express'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { errorHandler } from './utils/errorHandler.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()

// Simple root + health endpoints
app.get('/', (_req, res) => res.json({ ok: true, message: 'Hello from CI/CD demo 👋' }))
app.get('/health', (_req, res) => res.status(200).send('OK'))

// Auto-mount all routers placed under src/routes/auto.
// The route files are ES modules, so they are loaded with import() (not require()):
// this works on every Node version and lets Vitest measure their coverage.
const autoDir = path.join(__dirname, 'routes', 'auto')
const files = fs.existsSync(autoDir)
  ? fs.readdirSync(autoDir).filter(f => f.endsWith('.route.js')).sort()
  : []
for (const f of files) {
  const mod = await import(pathToFileURL(path.join(autoDir, f)).href)
  app.use('/', mod.default)
}

// Global error middleware last
app.use(errorHandler)

export default app
