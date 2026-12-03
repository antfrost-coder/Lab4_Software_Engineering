/**
 * GET /info → merges two small helpers for easy unit testing.
 * Returns: { name, version, node, uptime }
 * uptime changes on every call, so the response must never be cached.
 */
import { Router } from 'express'
import { getPackageInfo, getRuntimeInfo } from '../../utils/appInfo.js'

const router = Router()

router.get('/info', (_req, res) => {
  const info = { ...getPackageInfo(), ...getRuntimeInfo() }
  res.set('Cache-Control', 'no-store')
  res.status(200).json(info)
})

export default router
