import { read } from '../config/database.js';

class TemaController {

    // BUSCAR TEMA POR ID
    static async buscarPorId(req, res) {

        try {
            const { id } = req.params;

            const tema = await read(
                'temas_redacao',
                `temas_redacao_id = ${id}`
            );

            if (!tema || tema.length === 0) {

                return res.status(404).json({
                    mensagem: 'Tema não encontrado'
                });

            }

            return res.status(200).json(tema[0]);

        } catch (erro) {

            console.log(erro);

            return res.status(500).json({
                mensagem: 'Erro ao buscar tema'
            });
        }
    }
}

export default TemaController;