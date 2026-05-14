import express from 'express';
import * as healthController from '../controllers/healthController.js';

const router = express.Router();

router.get('/', healthController.getRoot);
router.get('/health', healthController.getHealth);

export default router;
