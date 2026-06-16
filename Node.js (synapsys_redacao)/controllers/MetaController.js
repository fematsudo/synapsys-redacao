import { create, read, update, deleteRecord } from '../config/database.js';

class MetaController {

    // CRIAR META
    static async criar(req, res) {
        try {

            const usuario_id = req.usuario?.id;
            const { titulo, descricao, prazo } = req.body;

            if (!usuario_id) {
                return res.status(401).json({ mensagem: 'Usuário não autenticado' });
            }

            const tituloLimpo = titulo?.trim();
            const descricaoLimpa = descricao?.trim();

            if (!tituloLimpo || tituloLimpo.length < 2) {
                return res.status(400).json({ 
                    mensagem: 'Título inválido.' 
                });
            }

            if (!descricaoLimpa || descricaoLimpa.length < 2) {
                return res.status(400).json({ 
                    mensagem: 'Descrição inválida.' 
                });
            }

            if (!prazo) {
                return res.status(400).json({ 
                    mensagem: 'É necessário selecionar um prazo.' 
                });
            }

            const hoje = new Date().toISOString().split('T')[0];

            if (prazo <= hoje) {
                return res.status(400).json({ 
                    mensagem: 'O prazo precisa ser futuro.' 
                });
            }

            const metaExistente = await read(
                'metas',
                'usuario_id = ? AND titulo = ?',
                [usuario_id, tituloLimpo]
            );

            if (metaExistente.length > 0) {
                return res.status(400).json({ 
                    mensagem: 'Meta já existe.' 
                });
            }

            const novaMeta = {usuario_id, titulo: tituloLimpo, descricao: descricaoLimpa, prazo};

            const metas_id = await create('metas', novaMeta);

            return res.status(201).json({ 
                sucesso: true, metas_id 
            });

        } catch (erro) {
            console.log(erro);
            return res.status(500).json({ 
                mensagem: 'Erro ao criar meta.' 
            });
        }
    }

    // LISTAR METAS
    static async listar(req, res) {
        try {

            const usuario_id = req.usuario?.id;

            if (!usuario_id) {
                return res.status(401).json({ 
                    mensagem: 'Usuário não autenticado' 
                });
            }

            const metas = await read( 'metas', 'usuario_id = ?', [usuario_id]);

            return res.status(200).json(metas);

        } catch (erro) {
            console.log(erro);
            return res.status(500).json({ 
                mensagem: 'Erro ao buscar metas.' 
            });
        }
    }

    // EDITAR META
    static async editar(req, res) {
        try {

            const usuario_id = req.usuario?.id;
            const { metas_id } = req.params;
            const { titulo, descricao, prazo } = req.body;

            if (!usuario_id) {
                return res.status(401).json({ 
                    mensagem: 'Usuário não autenticado' 
                });
            }

            const tituloLimpo = titulo?.trim();
            const descricaoLimpa = descricao?.trim();

            if (!tituloLimpo || tituloLimpo.length < 2) {
                return res.status(400).json({ 
                    mensagem: 'Título inválido.' 
                });
            }

            if (!descricaoLimpa || descricaoLimpa.length < 2) {
                return res.status(400).json({ 
                    mensagem: 'Descrição inválida.' 
                });
            }

            if (!prazo) {
                return res.status(400).json({ 
                    mensagem: 'Prazo obrigatório.' 
                });
            }

            await update(
                'metas',
                {
                    titulo: tituloLimpo,
                    descricao: descricaoLimpa,
                    prazo
                },
                'metas_id = ?',
                [metas_id]
            );

            return res.status(200).json({ 
                sucesso: true, 
                mensagem: 'Meta atualizada' 
            });

        } catch (erro) {
            console.log(erro);
            return res.status(500).json({ 
                mensagem: 'Erro ao editar meta' 
            });
        }
    }

    // EXCLUIR META
    static async excluir(req, res) {
        try {

            console.log(req.params);

            const { metas_id } = req.params;

            console.log("metas_id:", metas_id);

            await deleteRecord(
                'metas',
                'metas_id = ?',
                [metas_id]
            );

            return res.status(200).json({
                sucesso: true,
                mensagem: 'Meta excluída'
            });

        } catch (erro) {
            console.log(erro);
            return res.status(500).json({
                mensagem: 'Erro ao excluir meta'
            });
        }
    }

    // CONCLUIR META
    static async concluir(req, res) {
        try {

            const { metas_id } = req.params;

            const meta = await read(
                'metas',
                'metas_id = ?',
                [metas_id]
            );

            if (meta.length === 0) {
                return res.status(404).json({ 
                    mensagem: 'Meta não encontrada' 
                });
            }

            const atual = meta[0].concluida;

            await update(
                'metas',
                { concluida: !atual },
                'metas_id = ?',
                [metas_id]
            );

            return res.status(200).json({ 
                sucesso: true 
            });

        } catch (erro) {
            console.log(erro);
            return res.status(500).json({ 
                mensagem: 'Erro ao concluir meta' 
            });
        }
    }

    // DASHBOARD
    static async dashboard(req, res) {
        try {
            const usuario_id = req.usuario?.id;

            if (!usuario_id) {
                return res.status(401).json({ 
                    mensagem: 'Usuário não autenticado' 
                });
            }

            const dadosRedacoes = await read(
                'redacoes',
                'usuario_id = ?',
                [usuario_id]
            );
            const redacoes = Array.isArray(dadosRedacoes) ? dadosRedacoes : [];

            const redacoesConcluidas = redacoes.filter(r =>
                r.status === 'concluido' && Number(r.nota_total) > 0
            );

            const somaNotas = redacoesConcluidas.reduce(
                (acc, r) => acc + Number(r.nota_total || 0),
                0
            );

            const mediaNotas = redacoesConcluidas.length
                ? somaNotas / redacoesConcluidas.length
                : 0;

            const agora = new Date();
            const seteDiasAtras = new Date(agora.getTime() - 7 * 24 * 60 * 60 * 1000);

            const totalRedacoes = redacoes.filter(r => r.status === 'concluido').length;

            return res.status(200).json({
                redacoesSemana: totalRedacoes,
                mediaNotas: Number(mediaNotas.toFixed(2))
            });

        } catch (erro) {
            console.error("Erro detalhado no Dashboard:", erro); 
            return res.status(500).json({ 
                mensagem: 'Erro ao buscar dashboard' 
            });
        }
    }
}

export default MetaController;