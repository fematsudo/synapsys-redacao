import express from 'express';

import MetaController from '../controllers/MetaController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/', authMiddleware, MetaController.criar);
router.get('/', authMiddleware, MetaController.listar);
router.put('/:metas_id', authMiddleware, MetaController.editar);
router.delete('/:metas_id', authMiddleware, MetaController.excluir);
router.patch('/:metas_id/concluir', authMiddleware, MetaController.concluir);
router.get('/dashboard', authMiddleware, MetaController.dashboard);

export default router;