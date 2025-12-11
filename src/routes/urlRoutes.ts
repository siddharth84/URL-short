import express from 'express';
import { shortenUrl, redirectUrl } from '../controllers/urlController';
import limiter from '../middleware/rateLimit';

const router = express.Router();

// Apply rate limiting only to the create endpoint
router.post('/shorten', limiter, shortenUrl);
router.get('/:alias', redirectUrl);

export default router;
