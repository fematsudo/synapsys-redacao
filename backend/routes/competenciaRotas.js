import express from 'express';

import CompetenciaController from '../controllers/CompetenciaController.js';

const router = express.Router();

router.get('/', CompetenciaController.listar);

export default router;