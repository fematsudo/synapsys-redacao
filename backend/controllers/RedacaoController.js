import { read } from '../config/database.js';

class RedacaoController {

    // LISTAR TEMAS DAS REDAÇÕES
    static async listar(req, res) {
    try {
        const usuario_id = req.usuario?.id;

        const temas = await read('temas_redacao', 'ativo = true');

        let redacoes = [];

        if (usuario_id) {
            redacoes = await read(
                'redacoes',
                `usuario_id = ${usuario_id}`
            );
        }

        const resultado = temas.map((tema) => {

            const redacao = redacoes.find(
                (r) => r.tema_id === tema.temas_redacao_id
            );

            return {
                ...tema,
                redacoes_id: redacao?.redacoes_id || null,
                status: redacao?.status || 'nao_iniciado',
                nota_total: redacao?.nota_total || 0
            };
        });

        return res.status(200).json(resultado);

    } catch (erro) {
        console.log(erro);

        return res.status(500).json({
            mensagem: 'Erro ao buscar redações'
        });
    }
}
}

export default RedacaoController;