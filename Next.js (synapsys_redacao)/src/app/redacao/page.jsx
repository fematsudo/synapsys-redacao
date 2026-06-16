'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { buscarRedacoes } from '../services/api';

import './redacao.css';

export default function Page() {

    const router = useRouter();
    const [logado, setLogado] = useState(false);
    const [temas, setTemas] = useState([]);
    const [erro, setErro] = useState('');
    const [carregando, setCarregando] = useState(true);
    const [paginaAtual, setPaginaAtual] = useState(1);
    const itensPorPagina = 4;
    const indiceFinal = paginaAtual * itensPorPagina;
    const indiceInicial = indiceFinal - itensPorPagina;
    const temasPaginados = temas.slice(indiceInicial, indiceFinal);
    const totalPaginas = Math.ceil(temas.length / itensPorPagina);

    useEffect(() => {
        const token = localStorage.getItem('token');
        setLogado(!!token);
    }, []);


    useEffect(() => {
        carregarTemas();
    }, []);

    async function carregarTemas() {
        try {
            setCarregando(true);
            const dados = await buscarRedacoes(1);
            setTemas(dados);
        } catch (erro) {
            console.log(erro);
            setErro(erro.message);
        } finally {
            setCarregando(false);
        }
    }

    function iniciarTema(id) {
    router.push(`/texto_motivador/${id}`);
}

function verCorrecao(redacoesId) {
    router.push(`/correcao/${redacoesId}`);
}

    return (<>
        <div className='pagina'>
            
            {/* MENSAGEM LOGIN */}
            {!logado && (
                <div className="visitor-warning-redacao">
                    <i className="bi bi-info-circle-fill"></i>
                    <span>Você está acessando como visitante. Para salvar progresso, notas e redações, é necessário criar uma conta.</span>
                    <button className="visitor-login-btn-redacao" onClick={() => router.push('/login')}>Fazer login</button>
                </div>
            )}

            <div className="paginaTemas">
            

            {/* LADO ESQUERDO */}
            <section className='leftTemas'>

                {/* TÍTULO */}
                <h1>Temas de <br/> Redação</h1>

                {/* INTRODUÇÃO */}
                <div className='infoBox'>
                    <p>Aqui você encontra temas organizados para praticar sua redação de forma contínua e estratégica.</p>
                    <p>Desenvolva argumentação, repertório e escrita para evoluir sua performance no ENEM.</p>
                    <p>Escolha um tema ao lado e comece sua evolução.</p>
                </div>

                {/* DICA */}
                <div className='dicaBox'>
                    <span><i className="bi bi-star"></i></span>

                    <div>
                        <h3>Dica para evoluir</h3>
                        <p>Escreva com frequência e revise seus textos.</p>
                        <p>A consistência é o segredo da aprovação!</p>
                    </div>
                </div>

                {/* IMAGEM */}
                <img src="/menina_ilustrando.png" alt="ilustração" className="imgDecor"/>
            </section>

            {/* LADO DIREITO */}
            <section className='rightTemas'>

                {/* TÍTULO + LINHA */}
                <div className='tituloArea'>
                    <h2>Temas disponíveis</h2>
                    <div className='linha-redacao'></div>
                </div>

                {/* ERRO */}
                {erro && (<p className='erroMensagem'>{erro}</p>)}

                {/* LOADING */}
                {carregando && (<p>Carregando temas...</p>)}

                {/* SEM TEMAS */}
                {!carregando && temas.length === 0 && (<p>Nenhum tema encontrado</p>)}

                {/* LISTA */}
                {temasPaginados.map((tema) => {
                    console.log(tema);

                    {/* STATUS USUÁRIO */}
                    let status = 'NÃO INICIADO';
                    let botao = 'Iniciar';
                    let classeStatus = 'statusNaoComecou';
                    let botaoFinal = 'btn-primary';

                    // EM ANDAMENTO
                    if (tema.status === 'em_andamento') {
                        status = 'EM ANDAMENTO';
                        botao = 'Continuar';
                        classeStatus = 'statusAndamento';
                    }

                    // CONCLUÍDO
                    if (tema.status === 'concluido') {
                        status = 'CONCLUÍDO';
                        botao = tema.nota_total;
                        classeStatus = 'statusConcluido';
                        botaoFinal = 'notaTema';
                    }

                    return (
                        <div key={tema.temas_redacao_id} className='cardTema'>
                            <div className='cardTemaBody'>

                                {/* ESQUERDA */}
                                <div className='conteudoTema'>

                                    {/* ÍCONE */}
                                    <div className='iconeTema'>
                                        <i className="bi bi-journal-text"></i>
                                    </div>

                                    {/* TÍTULO + DESCRIÇÃO */}
                                    <div>
                                        <h6>{tema.titulo}</h6>
                                        <small>{tema.descricao}</small>
                                    </div>
                                </div>

                                {/* DIREITA */}
                                <div className='acoesTema'>

                                    {/* STATUS */}
                                    <span className={`statusTema ${classeStatus}`}>
                                        {tema.status === 'em_andamento' && (
                                            <i className="bi-hourglass-split"></i>
                                        )}

                                        {tema.status === 'concluido' && (
                                            <i className="bi bi-check-circle-fill"></i>
                                        )}

                                        {tema.status !== 'em_andamento' && tema.status !== 'concluido' && (
                                            <i className="bi bi-x-circle"></i>
                                        )}

                                        {" "}{status}
                                    </span>


                                    {/* BOTÃO */}
                                    <button
                                        className={`botaoTema ${tema.status === 'concluido' ? 'notaTema' : ''}`}
                                        onClick={() => {
                                            if (tema.status === 'concluido' && tema.redacoes_id) {
                                                verCorrecao(tema.redacoes_id);
                                            } else {
                                                iniciarTema(tema.temas_redacao_id);
                                            }
                                        }}
                                    >
                                        {tema.status === 'concluido' ? (
                                            <>
                                                <small>NOTA FINAL</small>
                                                <p>{tema.nota_total}</p>
                                                <span>Ver nota</span>
                                            </>
                                        ) : (
                                            <>
                                                <i className="bi bi-arrow-bar-right"></i>
                                                {tema.status === 'em_andamento' ? 'Continuar' : 'Iniciar'}
                                            </>
                                        )}
                                    </button>

                                </div>
                            </div>
                        </div>
                    );
                })}

                {/* PAGINAÇÃO */}
                <div className="paginacao">
                    <button className="btnPag" onClick={() => setPaginaAtual((p) => Math.max(p - 1, 1))} disabled={paginaAtual === 1}>
                        <i className="bi bi-chevron-left"></i> Anterior
                    </button>

                    <div className="infoPag">
                        Página <strong>{paginaAtual}</strong> de {totalPaginas}
                    </div>

                    <button className="btnPag" onClick={() => setPaginaAtual((p) => Math.min(p + 1, totalPaginas))} disabled={paginaAtual === totalPaginas}>
                        Próxima <i className="bi bi-chevron-right"></i>
                    </button>
                </div>
            </section>
        </div>
        </div>
    </>);
}