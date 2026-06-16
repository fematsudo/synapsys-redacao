import { read } from '../config/database.js';

class TextoMotivadorController {

    // BUSCAR TEXTOS MOTIVADORES
    static async buscarPorTema(req, res) {

        try {
            const { tema_id } = req.params;

            if (!tema_id || isNaN(tema_id)) {
                return res.status(400).json({
                    mensagem: 'ID inválido'
                });
            }

            const textos = await read(
                'textos_motivadores',
                `tema_id = ${tema_id}`
            );

            res.status(200).json(textos);

        } catch (erro) {
            console.log(erro);

            res.status(500).json({
                mensagem: 'Erro ao buscar textos motivadores'
            });

        }

    }

}

export default TextoMotivadorController;