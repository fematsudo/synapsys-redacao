import express from 'express';

import RedacaoUsuarioController from '../controllers/RedacaoUsuarioController.js';

import { authMiddleware } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/', authMiddleware, RedacaoUsuarioController.salvar);
router.post('/:redacoes_id/corrigir', RedacaoUsuarioController.corrigir);
router.get('/:redacoes_id/correcao', RedacaoUsuarioController.buscarCorrecao);
router.get('/:tema_id', authMiddleware, RedacaoUsuarioController.buscarRedacao);

export default router;