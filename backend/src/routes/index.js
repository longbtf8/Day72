import express from 'express';
import healthRoute from './healthRoute.js';
import itemRoute from './itemRoute.js';

const router = express.Router();

router.use('/', healthRoute);
router.use('/items', itemRoute);

export default router;
