/**
 * Unit tests for src/utils/errorHandler.js.
 * We stub a minimal `res` object to capture status and body.
 */
import { describe, it, expect, vi, afterEach } from 'vitest'
import { errorHandler } from '../../src/utils/errorHandler.js'

function makeRes () {
  return {
    statusCode: 0,
    body: null,
    status (code) { this.statusCode = code; return this },
    json (obj) { this.body = obj; return this }
  }
}

describe('errorHandler', () => {
  afterEach(() => vi.restoreAllMocks())

  it('defaults to 500 with generic message', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const res = makeRes()
    errorHandler({}, {}, res, () => {})
    expect(res.statusCode).toBe(500)
    expect(res.body).toEqual({ error: true, message: 'Internal Server Error' })
  })

  it('uses provided status and message for client errors', () => {
    const res = makeRes()
    errorHandler({ status: 418, message: 'teapot' }, {}, res, () => {})
    expect(res.statusCode).toBe(418)
    expect(res.body).toEqual({ error: true, message: 'teapot' })
  })

  it('falls back to a default message when a client error has none', () => {
    const res = makeRes()
    errorHandler({ status: 404 }, {}, res, () => {})
    expect(res.body).toEqual({ error: true, message: 'Error' })
  })

  it('hides the message of server errors and logs the error', () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    const err = { status: 503, message: 'database password is wrong' }
    const res = makeRes()
    errorHandler(err, {}, res, () => {})
    expect(res.statusCode).toBe(503)
    expect(res.body).toEqual({ error: true, message: 'Internal Server Error' })
    expect(log).toHaveBeenCalledWith(err)
  })

  it('handles a missing error object', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const res = makeRes()
    errorHandler(undefined, {}, res, () => {})
    expect(res.statusCode).toBe(500)
  })
})
