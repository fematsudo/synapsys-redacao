import express from 'express';

import { IaChatController } from '../controllers/IaChatController.js'; 

const rotas = express.Router();

rotas.post('/', IaChatController.enviarMensagem);

export default rotas;