import { create, read, update } from '../config/database.js';
import { corrigirRedacaoIA } from '../services/geminiService.js';

class RedacaoController {

    // CORREÇÃO REDAÇÃO
    static async corrigir(req, res) {
        try {
            const { redacoes_id } = req.params;


            const redacao = await read(
                'redacoes',
                `redacoes_id = ${redacoes_id}`
            );

            if (!redacao.length) {
                return res.status(404).json({
                    mensagem: 'Redação não encontrada'
                });
            }

            const tema = await read(
                'temas_redacao',
                `temas_redacao_id = ${redacao[0].tema_id}`
            );

            if (!tema.length) {
                return res.status(404).json({
                    mensagem: 'Tema não encontrado'
                });
            }

            let resultado;
            try {
                console.log("Enviando para a IA...", tema[0].titulo);
                resultado = await corrigirRedacaoIA(
                    tema[0].titulo,
                    redacao[0].conteudo
                );
                console.log("Resposta recebida da IA:", resultado);
            } catch (erroIA) {
                console.error("Falha na comunicação com o Gemini:", erroIA.message);
                
                if (erroIA.message?.includes('429') || erroIA.status === 429) {
                    return res.status(429).json({
                        mensagem: 'O limite diário de correções da inteligência artificial foi atingido. Por favor, tente novamente mais tarde.'
                    });
                }

                return res.status(503).json({
                    mensagem: 'O serviço de inteligência artificial está indisponível no momento. Tente novamente em alguns instantes.'
                });
            }

            await update(
                'redacoes',
                {
                    nota_competencia_1: resultado?.nota_competencia_1 || 0,
                    nota_competencia_2: resultado?.nota_competencia_2 || 0,
                    nota_competencia_3: resultado?.nota_competencia_3 || 0,
                    nota_competencia_4: resultado?.nota_competencia_4 || 0,
                    nota_competencia_5: resultado?.nota_competencia_5 || 0,
                    nota_total: resultado?.nota_total || 0,
                    feedback_ia: resultado?.feedback_geral || '',
                    feedback_competencia_1: resultado?.feedback_competencia_1 || '',
                    feedback_competencia_2: resultado?.feedback_competencia_2 || '',
                    feedback_competencia_3: resultado?.feedback_competencia_3 || '',
                    feedback_competencia_4: resultado?.feedback_competencia_4 || '',
                    feedback_competencia_5: resultado?.feedback_competencia_5 || ''
                },
                `redacoes_id = ${redacoes_id}`
            );

            return res.status(200).json({
                mensagem: 'Redação corrigida com sucesso'
            });

        } catch (erro) {
            console.log("Erro crítico no controller:", erro);
            return res.status(500).json({
                mensagem: 'Erro interno ao processar a correção'
            });
        }
    }   

    // BUSCAR CORREÇÃO REDAÇÃO
    static async buscarCorrecao(req, res) {
        try {
            const { redacoes_id } = req.params;

            const redacao = await read(
                'redacoes',
                `redacoes_id = ${redacoes_id}`
            );

            if (!redacao.length) {

                return res.status(404).json({
                    mensagem: 'Redação não encontrada'
                });

            }

            const tema = await read(
                'temas_redacao',
                `temas_redacao_id = ${redacao[0].tema_id}`
            );

            return res.status(200).json({
                ...redacao[0],
                titulo: tema[0].titulo
            });

        } catch (erro) {

            console.log(erro);

            return res.status(500).json({
                mensagem: 'Erro ao buscar correção'
            });
        }
    }

    // SALVAR REDAÇÃO
    static async salvar(req, res) {
        try {

            const { tema_id, conteudo, status } = req.body;
            const usuario_id = req.usuario?.id;

            if (!usuario_id) {
            console.log("usuario_id");
            console.log(usuario_id);

                return res.status(401).json({ 
                    mensagem: 'Usuário não autenticado' 
                });
            }

            const redacaoExistente = await read(
                'redacoes',
                'usuario_id = ? AND tema_id = ?',
                [usuario_id, tema_id]
            );

            if (redacaoExistente.length > 0) {

                await update(
                    'redacoes',
                    {
                        conteudo,
                        status
                    },
                    'redacoes_id = ?',
                    [redacaoExistente[0].redacoes_id]
                );

                return res.status(200).json({
                    redacoes_id: redacaoExistente[0].redacoes_id,
                    mensagem: 'Redação atualizada com sucesso'
                });
            }

            const redacoes_id = await create('redacoes', {
                usuario_id,
                tema_id,
                conteudo,
                status
            });

            return res.status(201).json({
                redacoes_id,
                mensagem: 'Redação criada com sucesso'
            });

        } catch (erro) {
            console.log('ERRO salvar redação:', erro);

            return res.status(500).json({
                mensagem: 'Erro ao salvar redação'
            });
        }
    }

    // BUSCAR REDAÇÃO SALVA
    static async buscarRedacao(req, res) {
        try {
            const { tema_id } = req.params;
            const usuario_id = req.usuario.id;

            if (!usuario_id || !tema_id) {
                return res.status(400).json({
                    mensagem: 'usuario_id e tema_id são obrigatórios'
                });
            }

            const usuarioIdNum = Number(usuario_id);
            const temaIdNum = Number(tema_id);

            if (isNaN(usuarioIdNum) || isNaN(temaIdNum)) {
                return res.status(400).json({
                    mensagem: 'IDs inválidos'
                });
            }

            const redacao = await read(
                'redacoes',
                `
                usuario_id = ${usuarioIdNum}
                AND tema_id = ${temaIdNum}
                `
            );

            if (!redacao || redacao.length === 0) {
                return res.status(200).json({
                    existe: false,
                    redacao: null
                });
            }

            return res.status(200).json({
                existe: true,
                redacao: redacao[0]
            });

        } catch (erro) {
            console.log('Erro buscarRedacao:', erro);

            return res.status(500).json({
                mensagem: 'Erro ao buscar redação salva'
            });
        }
    }
}

export default RedacaoController;