'use client';

import { use, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import { buscarTemaPorId, salvarRedacao, buscarRedacao, corrigirRedacao } from '../../services/api';

import './produzir_redacao.css';

export default function Redacao({ params }) {

    const router = useRouter();
    const resolvedParams = use(params);
    const temaId = resolvedParams.tema_id;
    const [tema, setTema] = useState(null);
    const [conteudo, setConteudo] = useState('');

    useEffect(() => {
        import("bootstrap").then((bootstrap) => {
            document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(el => new bootstrap.Tooltip(el));
        });
    }, []);

    useEffect(() => {
        async function carregarDados() {
            try {
                const resultadoTema = await buscarTemaPorId(temaId);
                setTema(resultadoTema);
                const redacaoSalva = await buscarRedacao(temaId);
                console.log("Redação recebida:", redacaoSalva);

                if (redacaoSalva?.redacao?.conteudo) {
                    setConteudo(redacaoSalva.redacao.conteudo);
                }

            } catch (erro) {
                console.log(erro);
            }
        }

        if (temaId) {
            carregarDados();
        }
    }, [temaId]);

    async function salvar(statusRecebido) {
        try {
            let status = statusRecebido;

            if (!conteudo.trim()) {
                status = 'nao_iniciado';
            }

            const resultado = await salvarRedacao({ tema_id: temaId, conteudo, status});

            router.push(`/texto_motivador/${temaId}`);

            return resultado;

        } catch (erro) {
            console.error('Erro no salvar():', erro.message);
            throw erro;
        }
    }

    async function finalizarRedacao() {
        try {
            const resultado = await salvar('concluido');

            router.push(`/correcao/${resultado.redacoes_id}`);

            await corrigirRedacao(resultado.redacoes_id);

        } catch (erro) {
            console.log(erro);
        }
    }

    return (<>
        <div className='pagina-pr'>
            <div className="page-container">

                {/* BOTÃO VOLTAR */}
                <button type="button" className="btn btn-secondary btn-voltar" data-bs-toggle="tooltip" data-bs-placement="bottom" title="Sua redação ficará salva!"
                    onClick={async () => {
                        await salvar('em_andamento');

                        const tooltipEl = document.querySelector('.tooltip');
                        if (tooltipEl) tooltipEl.remove();

                        router.push(`/texto_motivador/${temaId}`);
                    }}>
                    <i className="bi bi-arrow-left"></i> Voltar
                </button>

                {/* BOTÃO FINALIZAR REDAÇÃO */}
                <button type="button" className="btn-finalizar" onClick={finalizarRedacao}>
                    <i className="bi bi-check2-circle"></i> Finalizar redação
                </button>

                {/* ÁREA REDAÇÃO */}
                <div className="page">
                    <div className="card redacao-card">
                        <div className="header">

                            {/* TEMA */}
                            <h5 className="tema-pr">Tema:</h5>
        
                            <div className="card-tema-box">
                                <div className="titulo-pr">{tema?.titulo}</div>
                            </div>
                        </div>

                        {/* ESCREVER REDAÇÃO */}
                        <textarea value={conteudo} onChange={(e) => setConteudo(e.target.value)} placeholder="Comece sua redação..." className="redacao-area"/>
                    </div>
                </div>
            </div>
        </div>
    </>);
}