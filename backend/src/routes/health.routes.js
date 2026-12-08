import { Router } from 'express';
import { checkDatabaseConnection } from '../config/prisma.js';
import { env } from '../config/env.js';

const router = Router();

router.get('/', async (_req, res, next) => {
  try {
    const database = await checkDatabaseConnection();

    res.status(200).json({
      status: 'ok',
      service: 'jamva-backend',
      environment: env.nodeEnv,
      uptimeSeconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
      database,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
