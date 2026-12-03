/**
 * Integration test for GET /boom (DEVOPS-7).
 * Acceptance criteria: GET /boom triggers a 500 error and the global error
 * handler returns { error: true, message }.
 */
import request from 'supertest'
import app from '../src/app.js'
import { describe, it, expect, vi, afterEach } from 'vitest'

describe('GET /boom', () => {
  afterEach(() => vi.restoreAllMocks())

  it('returns 500 with error payload', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const res = await request(app).get('/boom')
    expect(res.status).toBe(500)
    expect(res.headers['content-type']).toMatch(/application\/json/)
    expect(res.body).toEqual({ error: true, message: 'Internal Server Error' })
  })

  it('logs the original error on the server without leaking it', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    const res = await request(app).get('/boom')
    expect(log).toHaveBeenCalledTimes(1)
    expect(log.mock.calls[0][0].message).toBe('Boom!')
    expect(JSON.stringify(res.body)).not.toContain('Boom!')
  })

  it('leaves the app working for the next request', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    await request(app).get('/boom')
    expect((await request(app).get('/health')).status).toBe(200)
  })
})
