/**
 * Integration test for GET /info (DEVOPS-6).
 * Acceptance criteria: JSON response { name, version, node, uptime }.
 */
import request from 'supertest'
import app from '../src/app.js'
import { getPackageInfo } from '../src/utils/appInfo.js'
import { describe, it, expect } from 'vitest'

describe('GET /info', () => {
  it('returns app info', async () => {
    const res = await request(app).get('/info')
    expect(res.status).toBe(200)
    expect(res.headers['content-type']).toMatch(/application\/json/)
    expect(typeof res.body.name).toBe('string')
    expect(typeof res.body.version).toBe('string')
    expect(typeof res.body.node).toBe('string')
    expect(typeof res.body.uptime).toBe('number')
  })

  it('returns exactly name, version, node and uptime', async () => {
    const res = await request(app).get('/info')
    expect(Object.keys(res.body).sort()).toEqual(['name', 'node', 'uptime', 'version'])
  })

  it('takes name and version from package.json and node from the runtime', async () => {
    const res = await request(app).get('/info')
    expect(res.body).toMatchObject(getPackageInfo())
    expect(res.body.node).toBe(process.version)
  })

  it('has plausible node version & non-negative uptime', async () => {
    const res = await request(app).get('/info')
    expect(res.body.node).toMatch(/^v\d+\.\d+\.\d+/)
    expect(res.body.uptime).toBeGreaterThanOrEqual(0)
  })

  it('is never cached and reports a growing uptime', async () => {
    const first = await request(app).get('/info')
    expect(first.headers['cache-control']).toBe('no-store')
    await new Promise(resolve => setTimeout(resolve, 20))
    const second = await request(app).get('/info')
    expect(second.body.uptime).toBeGreaterThan(first.body.uptime)
  })
})
