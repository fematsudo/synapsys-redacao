import express from 'express';

import TextoMotivadorController from '../controllers/TextoMotivadorController.js';

const router = express.Router();

router.get('/:tema_id', TextoMotivadorController.buscarPorTema);

export default router;