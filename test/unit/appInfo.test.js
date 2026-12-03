/**
 * Unit tests for src/utils/appInfo.js.
 * No HTTP or Express involved; just pure functions.
 */
import { describe, it, expect, vi } from 'vitest'
import fs from 'node:fs'
import { getPackageInfo, getRuntimeInfo } from '../../src/utils/appInfo.js'

const pkg = JSON.parse(fs.readFileSync(new URL('../../package.json', import.meta.url), 'utf-8'))

describe('getPackageInfo', () => {
  it('returns name and version', () => {
    const info = getPackageInfo()
    expect(info).toHaveProperty('name')
    expect(info).toHaveProperty('version')
  })

  it('returns only name and version, as written in package.json', () => {
    expect(getPackageInfo()).toEqual({ name: pkg.name, version: pkg.version })
  })
})

describe('getRuntimeInfo', () => {
  it('returns node and uptime', () => {
    const runtime = getRuntimeInfo()
    expect(typeof runtime.node).toBe('string')
    expect(typeof runtime.uptime).toBe('number')
  })

  it('calls process.uptime()', () => {
    const spy = vi.spyOn(process, 'uptime')
    getRuntimeInfo()
    expect(spy).toHaveBeenCalled()
    spy.mockRestore()
  })

  it('returns the current Node version and uptime', () => {
    const spy = vi.spyOn(process, 'uptime').mockReturnValue(42)
    expect(getRuntimeInfo()).toEqual({ node: process.version, uptime: 42 })
    spy.mockRestore()
  })
})
