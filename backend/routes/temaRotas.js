import express from 'express';

import TemaController from '../controllers/TemaController.js';

const router = express.Router();

router.get('/:id', TemaController.buscarPorId);

export default router;