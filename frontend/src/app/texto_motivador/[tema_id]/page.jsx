'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { buscarTextosMotivadores } from '../../services/api';

import './textos_motivadores.css';

export default function Page({ params }) {

    const router = useRouter();
    const [textos, setTextos] = useState([]);
    const [temaId, setTemaId] = useState(null);

    useEffect(() => {
        async function pegarParams() {
            const resolvedParams = await params;
            setTemaId(resolvedParams.tema_id);
        }

        pegarParams();
    }, [params]);


    useEffect(() => {
        if (!temaId) return;

        async function carregar() {
            try {
                const resultado = await buscarTextosMotivadores(temaId);
                setTextos(resultado);

            } catch (erro) {
                console.log(erro);
            }
        }

        carregar();
    }, [temaId]);

    function irParaRedacao() {
        router.push(`/produzir_redacao/${temaId}`);

    }

    return (<>
        <div className='pagina-tm'>
            <div className="pagina-textos">

                {/* BOTÃO VOLTAR */}
                <button type="button" className="btn-voltar-tm" onClick={() => router.push('/redacao')}>
                    <i className="bi bi-arrow-left"></i> Voltar
                </button>

                {/* TÍTULO */}
                <h2 className="titulo-principal-tm">TEXTOS MOTIVADORES</h2>

                {/* TEXTOS */}
                {textos.map((texto) => (
                    <div key={`${texto.tema_id}-${texto.identificador}`} className="texto-motivador">

                        <h2 className="identificador-texto">{texto.identificador}</h2>

                        {/* TIPO: TEXTO */}
                        {texto.tipo === 'texto' && (
                            <div className="card-texto">
                                {texto.titulo && (
                                    <h3 className="titulo-texto">{texto.titulo} </h3>
                                )}

                                <div className="conteudo-texto">
                                    {texto.conteudo.split('\n').map((paragrafo, index) => (
                                        paragrafo.trim() !== '' && (
                                            <p key={index} className="paragrafo-texto">{paragrafo}</p>
                                        )
                                    ))}
                                </div>

                                {texto.fonte && (
                                    <p className="fonte-texto">Fonte: {texto.fonte}</p>
                                )}
                            </div>
                        )}

                        {/* TIPO: IMAGEM */}
                        {texto.tipo === 'imagem' && (
                            <div className="imagem-container">
                                <img className="imagem-texto" src={texto.imagem_url} alt={texto.identificador}/>

                                {texto.fonte && (
                                    <p className="fonte-imagem">Fonte: {texto.fonte}</p>
                                )}
                            </div>
                        )}

                        {/* TIPO: MISTO */}
                        {texto.tipo === 'misto' && (
                            <div className="card-texto">
                                {texto.titulo && (
                                    <h3 className="titulo-texto">{texto.titulo}</h3>
                                )}

                                <div className="conteudo-texto">
                                    {texto.conteudo.split('\n').map((paragrafo, index) => (
                                        paragrafo.trim() !== '' && (
                                            <p key={index} className="paragrafo-texto" dangerouslySetInnerHTML={{ __html: paragrafo }}></p>
                                        )
                                    ))}
                                </div>

                                {texto.imagem_url && (
                                    <div className="imagem-misto-container">
                                        <img className="imagem-misto" src={texto.imagem_url} alt={texto.identificador}/>
                                    </div>
                                )}

                                {texto.fonte && (
                                    <p className="fonte-texto">Fonte: {texto.fonte}</p>
                                )}
                            </div>
                        )}
                    </div>
                ))}

                {/* BOTÃO FAZER REDAÇÃO */}
                <div className="botao-container">
                    <button className="btn btn-primary btn-redacao" type="button" onClick={irParaRedacao}>Fazer a redação</button>
                </div>
            </div>
        </div>
    </>);
}