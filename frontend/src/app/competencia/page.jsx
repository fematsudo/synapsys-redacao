"use client";

import { useEffect, useState } from "react";
import { buscarCompetencias } from "../services/api";

import "./competencia.css";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function Competencia() {
  const [competencias, setCompetencias] = useState([]);

  useEffect(() => {
    async function carregarCompetencias() {
      try {
        const dados = await buscarCompetencias();
        setCompetencias(dados);
      } catch (erro) {
        console.log(erro);
      }
    }

    carregarCompetencias();
  }, []);

  const videosCompetencias = [
  "https://www.youtube.com/embed/gwfeWeitjUc",
  "https://www.youtube.com/embed/XVEeY6bd7nE",
  "https://www.youtube.com/embed/vEIxNIhBDVo",
  "https://www.youtube.com/embed/4sKPdq9HR7A",
  "https://www.youtube.com/embed/1WnT4pKXmvo"
];

  return (<>
    {/* BANNER */}
    <section>
      <img src="./banner_competencias.png" alt="Banner Competências" className="banner-competencias"/>
    </section>

    {/* INTRODUCAO */}
    <div className="introducao-competencia">

      {/* ICONE */}
      <div className="icone-box">
        <i className="bi bi-book"></i>
      </div>

      {/* TÍTULO + TEXTO */}
      <div className="introducao-texto">
        <h2>O que são as<span> Competências?</span></h2>

        <p>As competências do ENEM são critérios utilizados para avaliar diferentes habilidades na produção textual. Elas analisam desde o domínio da norma culta até a capacidade de propor soluções para problemas sociais de forma crítica e estruturada.</p>
      </div>

      {/* IMAGEM */}
      <div className="introducao-ilustracao">
        <img style={{ width: "500px" }} src="./caderno-enem.png" alt="caderno enem"/>
      </div>
    </div>

    {/* COMPETENCIAS */}
    <section className="competencias-section">
      <div className="area-competencias">

        {/* TÍTULO COMPETENCIAS */}
        <div className="titulo-principal">
          <span className="titulo-badge">Guia Completo</span>

          <h2>Conheça as<span> 5 competências do ENEM</span></h2>
        
          <div className="linha-titulo"></div>
            
          <p>Entenda como cada competência é avaliada e descubra o que fazer para alcançar uma excelente nota na redação.</p>
        </div>

        <div className="timeline" style={{ padding: "120px" }}>

          {/* LINHA LATERAL VERTICAL */}
          <div className="linha" style={{ marginBottom: "20px" }}></div>

          {/* LISTA COMPETENCIAS 1-5 */}
          {competencias.map((competencia, index) => (
            <div className="timeline-item" key={competencia.competencias_id}>

              {/* BOLA LATERAL */}
              <div className="timeline-marker">
                <div className={`bola ${index % 2 !== 0 ? "bola-clara" : ""}`}></div>
              </div>

              {/* NÚMERO COMPETENCIA */}
              <div className="timeline-content">
                <span className={`numero ${index % 2 !== 0 ? "numero-claro" : ""}`}>
                  {String(index + 1).padStart(2, "0")}
                </span>

                
                <div>
                  {/* TÍTULO COMPETENCIA */}
                  <h3>{competencia.nome_competencia}</h3>

                  <div>
                    {/* TEXTO COMPETENCIA */}
                    {competencia.descricao
                      .split("\n\n")
                      .map((paragrafo, index) => (
                        <p key={index}>{paragrafo}</p>
                    ))}

                    {/* VÍDEO COMPETENCIA */}
                    <div className="video-competencia">
                      <iframe
                        width="100%"
                        height="315"
                        src={videosCompetencias[index]}
                        title={`Vídeo Competência ${index + 1}`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen>
                      </iframe>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>);
}