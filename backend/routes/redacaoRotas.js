import express from 'express';

import RedacaoController from '../controllers/RedacaoController.js';

import { authMiddleware } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', authMiddleware, RedacaoController.listar);

export default router;