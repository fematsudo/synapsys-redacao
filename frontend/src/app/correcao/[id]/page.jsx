'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';
import { useParams, useRouter } from 'next/navigation';
import { buscarCorrecao } from '../../services/api';

import './correcao.css';

export default function Correcao() {

  const router = useRouter();

  const { id } = useParams();
  const [dados, setDados] = useState(null);

  useEffect(() => {
    if (!id) return;

    let intervalo;

    async function carregarCorrecao() {
      try {
        const resultado = await buscarCorrecao(id);

        if (resultado?.feedback_ia !== null && resultado?.feedback_ia !== '') {
          setDados(resultado);
          clearInterval(intervalo);
        }
      } catch (erro) {
        console.log("Correção ainda não concluída...");
      }
    }

    carregarCorrecao();

    intervalo = setInterval(carregarCorrecao, 3000);

    return () => {
      if (intervalo) clearInterval(intervalo);
    };
  }, [id]);

  if (!dados) {
  return (
    <div className="style={{ backgroundColor: #fff; }} correcaoPage loading-container d-flex flex-column align-items-center justify-content-center text-center">
      <div className="spinner-custom mb-4" role="status"></div>
      <h2 className="loading-titulo mb-2">Analisando sua redação...</h2>
      <p className="loading-texto mx-auto">Nossa Inteligência Artificial está avaliando seu texto detalhadamente...</p>
    </div>
  );
}

  return (<>
    <div className="correcaoPage">

      {/* BOTÃO VOLTAR */}
      <button className="btnTopo" onClick={() => router.push("/redacao")}>
        Voltar <i className="bi bi-arrow-right seta-icone"></i>
      </button>

      {/* CABEÇALHO */}
      <div className="topoCard">

        {/* TEMA */}
        <div>
          <span className="labelTema">TEMA</span>
          <h1 className="temaTitulo">{dados.titulo}</h1>
        </div>
        
        {/* NOTA */}
        <div className="notaBox">
          <span>Nota Final</span>
          <h2>{dados.nota_total}</h2>
        </div>
      </div>

      {/* CONTEÚDO */}
      <div className="conteudo">

        {/* REDAÇÃO */}
        <div className="redacaoCard">
          <div className="redacaoHeader">Sua redação</div>
          <textarea disabled className="redacaoArea" value={dados.conteudo} />
        </div>

        {/* LATERAL */}
        <div className="lateral">

          {/* DESEMPENHO GERAL */}
          <div className="resumoCard">
            <h3><i className="bi bi-journal-text"></i> Desempenho geral</h3>
            <p>{dados.feedback_ia}</p>
          </div>

          <div className="accordion accordion-flush" id="accordionFlushExample">
            {/* C1 */}
            <div className="faq-correcao-item">
              <h2 className="accordion-header" id="flush-headingOne">
                <button className="accordion-button collapsed faq-correcao" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseOne">
                  <div className="competenciaHeader">
                    <span><i className="bi bi-1-circle steps-icon"></i> Competência 1</span>
                    <div className="competenciaNotaArea">
                      <div className="notaLinha">
                        <div className="progress" role="progressbar" aria-valuenow={100} aria-valuemin={0} aria-valuemax={100}>
                          <div className="progress-bar" style={{ width: `${(dados.nota_competencia_1 / 200) * 100}%` }} />
                        </div>
                        <span className="notaCompetencia">{dados.nota_competencia_1}/200</span>
                      </div>
                    </div>
                  </div>
                </button>
              </h2>
              <div id="flush-collapseOne" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
                <div className="accordion-body-correcao">{dados.feedback_competencia_1}</div>
              </div>
            </div>

            {/* C2 */}
            <div className="faq-correcao-item">
              <h2 className="accordion-header" id="flush-headingTwo">
                <button className="accordion-button collapsed faq-correcao" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseTwo">
                <div className="competenciaHeader">
                  <span><i className="bi bi-2-circle steps-icon"></i> Competência 2</span>
                    <div className="competenciaNotaArea">
                      <div className="notaLinha">
                        <div className="progress" role="progressbar" aria-valuenow={80} aria-valuemin={0} aria-valuemax={100}>
                          <div className="progress-bar" style={{ width: `${(dados.nota_competencia_2 / 200) * 100}%` }} />
                        </div>
                        <span className="notaCompetencia">{dados.nota_competencia_2}/200</span>
                      </div>
                    </div>
                  </div>
                </button>
              </h2>
              <div id="flush-collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
                <div className="accordion-body-correcao">{dados.feedback_competencia_2}</div>
              </div>
            </div>

            {/* C3 */}
            <div className="faq-correcao-item">
              <h2 className="accordion-header" id="flush-headingThree">
                <button className="accordion-button collapsed faq-correcao" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseThree">
                  <div className="competenciaHeader">
                    <span><i className="bi bi-3-circle steps-icon"></i> Competência 3</span>
                    <div className="competenciaNotaArea">
                      <div className="notaLinha">
                        <div className="progress" role="progressbar" aria-valuenow={100} aria-valuemin={0} aria-valuemax={100}>
                          <div className="progress-bar" style={{ width: `${(dados.nota_competencia_3 / 200) * 100}%` }} />
                        </div>
                        <span className="notaCompetencia">{dados.nota_competencia_3}/200</span>
                      </div>
                    </div>
                  </div>
                </button>
              </h2>
              <div id="flush-collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
                <div className="accordion-body-correcao">{dados.feedback_competencia_3}</div>
              </div>
            </div>

            {/* C4 */}
            <div className="faq-correcao-item">
              <h2 className="accordion-header" id="flush-headingFour">
                <button className="accordion-button collapsed faq-correcao" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseFour">
                  <div className="competenciaHeader">
                    <span><i className="bi bi-4-circle steps-icon"></i> Competência 4</span>
                    <div className="competenciaNotaArea">
                      <div className="notaLinha">
                        <div className="progress" role="progressbar" aria-valuenow={90} aria-valuemin={0} aria-valuemax={100}>
                          <div className="progress-bar" style={{ width: `${(dados.nota_competencia_4 / 200) * 100}%` }} />
                        </div>
                        <span className="notaCompetencia">{dados.nota_competencia_4}/200</span>
                      </div>
                    </div>
                  </div>
                </button>
              </h2>
              <div id="flush-collapseFour" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
                <div className="accordion-body-correcao">{dados.feedback_competencia_4}</div>
              </div>
            </div>

            {/* C5 */}
            <div className="faq-correcao-item">
              <h2 className="accordion-header" id="flush-headingFive">
                <button className="accordion-button collapsed faq-correcao" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseFive">
                  <div className="competenciaHeader">
                    <span><i className="bi bi-5-circle steps-icon"></i> Competência 5</span>
                    <div className="competenciaNotaArea">
                      <div className="notaLinha">
                        <div className="progress" role="progressbar" aria-valuenow={90} aria-valuemin={0} aria-valuemax={100}>
                          <div className="progress-bar" style={{ width: `${(dados.nota_competencia_5 / 200) * 100}%` }} />
                        </div>
                        <span className="notaCompetencia">{dados.nota_competencia_5}/200</span>
                      </div>
                    </div>
                  </div>
                </button>
              </h2>
              <div id="flush-collapseFive" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
                <div className="accordion-body-correcao">{dados.feedback_competencia_5}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" strategy="afterInteractive"/>
  </>);
}