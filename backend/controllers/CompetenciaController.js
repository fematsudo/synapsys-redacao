import { read } from '../config/database.js';

class CompetenciaController {

    // LISTAR COMPETÊNCIAS
    static async listar(req, res) {
        try {
            const competencias = await read('competencias');
            res.status(200).json(competencias);
        } catch (erro) {
            console.log(erro);
            res.status(500).json({
                mensagem: 'Erro ao buscar competências'
            });
        }
    }
}

export default CompetenciaController;