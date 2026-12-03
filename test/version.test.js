/**
 * Integration test for GET /version (DEVOPS-5).
 * Acceptance criteria: HTTP 200, JSON { "version": "x.x.x" } taken from package.json.
 */
import request from 'supertest'
import fs from 'node:fs'
import app from '../src/app.js'
import { describe, it, expect } from 'vitest'

const pkg = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf-8'))

describe('GET /version', () => {
  it('returns package version as a non-empty string', async () => {
    const res = await request(app).get('/version')
    expect(res.status).toBe(200)
    expect(typeof res.body.version).toBe('string')
    expect(res.body.version.length).toBeGreaterThan(0)
  })

  it('responds with JSON content-type', async () => {
    const res = await request(app).get('/version')
    expect(res.headers['content-type']).toMatch(/application\/json/)
  })

  it('returns only the version key, in x.x.x format', async () => {
    const res = await request(app).get('/version')
    expect(Object.keys(res.body)).toEqual(['version'])
    expect(res.body.version).toMatch(/^\d+\.\d+\.\d+$/)
  })

  it('matches the version declared in package.json', async () => {
    const res = await request(app).get('/version')
    expect(res.body.version).toBe(pkg.version)
  })
})
