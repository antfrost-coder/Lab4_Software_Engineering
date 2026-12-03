/**
 * GET /version → { version: "<package.json version>" }
 * package.json stays the single source of truth: the version is read through
 * getPackageInfo() (shared with /info) instead of parsing the file a second time here.
 */
import { Router } from 'express'
import { getPackageInfo } from '../../utils/appInfo.js'

const router = Router()

router.get('/version', (_req, res) => {
  res.status(200).json({ version: getPackageInfo().version })
})

export default router
