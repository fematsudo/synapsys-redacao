import Script from 'next/script';
import "./paginaInical.css";

export default function Home() {
  
  return (<>
  
    {/* BANNER */}
    <img src="/banner_pagina_inicial.png" alt="Banner página inicial"/>

    {/* SOBRE */}
    <section className="container-fluid sobre-section">
      <div className="row w-100 align-items-center justify-content-center g-5">

        {/* TEXTO */}
        <div className="col-lg-6 d-flex justify-content-center">
          <div className="texto-sobre">
            <h1 className="titulo">Sobre a <span>Synapsys Redação</span></h1>

            <div className="linha-pi"/>

            <p>A Plataforma Synapsys Redação nasceu com o propósito de transformar a maneira como estudantes aprendem e evoluem na escrita. Utilizando inteligência artificial avançada, a plataforma oferece correções detalhadas, análises completas e orientações personalizadas.</p>
            <p>Mais do que apenas apontar erros, a Synapsys Redação ensina profundamente cada aspecto do texto, analisando competências, estrutura argumentativa e repertório sociocultural.</p>
            <p>Na Synapsys Redação, acreditamos que escrever bem depende de orientação de qualidade.</p>
          </div>
        </div>
          
        {/* IMAGEM */}
        <div className="col-lg-6 d-flex justify-content-center imagem-area">
          <div className="bolinhas"/>
          <div className="bolinhas2"/>

          <img src="/Menino Nota mil.png" alt="Menino Nota mil" className="imagem-menino"/>
        </div>
      </div>
    </section>

    {/* SEÇÃO ALUNOS */}
    <section className="testimonialSection">
      <div className="testimonialGrid">

        {/* ALUNO 1 */}
        <div className="testimonialCard">
          
          {/* IMAGEM */}
          <div className="testimonialImage">
            <img src="/aluno1.png" alt="Aluno 1" />
          </div>

          <div className="testimonialContent">
            <span className="quote">“</span>
            <p>A Synapsys mudou completamente minha forma de escrever. Consegui nota máxima na redação.</p>
            <h4>Lucas M.</h4>
            <span>Aluno Synapsys</span>
          </div>
        </div>

        {/* ALUNO 2 */}
        <div className="testimonialCard">

          {/* IMAGEM */}
          <div className="testimonialImage">
            <img src="/aluno2.png" alt="Aluno 2" />
          </div>

          <div className="testimonialContent">
            <span className="quote">“</span>
            <p>Saí de 720 para 980 no ENEM com as correções detalhadas da plataforma.</p>
            <h4>Maria Eduarda</h4>
            <span>Aluna Synapsys</span>
          </div>
        </div>

        {/* ALUNO 3 */}
        <div className="testimonialCard">

          {/* IMAGEM */}
          <div className="testimonialImage">
            <img src="/aluno3.png" alt="Aluno 3" />
          </div>

          <div className="testimonialContent">
            <span className="quote">“</span>
            <p>Plataforma completa e muito prática. Me ajudou a estruturar minhas redações.</p>
            <h4>João Pedro</h4>
            <span>Aluno Synapsys</span>
          </div>
        </div>

      </div>
    </section>

    {/* FAQ */}
    <section className="faqSection">
      <div className="faq">

        {/* ESQUERDA: TEXTO */}
        <div className="faqLeft">

          <div className="faqTopBadge">
            <i className="bi bi-question-circle"></i><span>Central de Ajuda</span>
          </div>

          <div className="faqTitleBlock">
            <div className="faqAccentLine"></div>
            <div>
              <h1 className="tituloFaq">
                Tire suas <span>dúvidas</span>
              </h1>

              <p className="textoFaq">Tudo o que você precisa saber sobre a Synapsys Redação em um só lugar. Respostas rápidas para te ajudar a evoluir mais rápido.</p>
            </div>
          </div>
        </div>

        {/* DIREITA: PERGUNTAS */}
        <div className="faqRight">
          <div className="accordion" id="accordionExample">

            {/* ITEM 1 */}
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne">
                  <span className="faqLeftIcon">?</span>
                  <span className="faqText">O que é a Synapsys Redação?</span>
                  <span className="faqIcon">
                    <i className="bi bi-caret-down"></i>
                    <i className="bi bi-caret-down-fill"></i>
                  </span>
                </button>
              </h2>

              <div id="collapseOne" className="accordion-collapse collapse"
                data-bs-parent="#accordionExample">

                <div className="accordion-body">
                  A Synapsys Redação é uma plataforma com IA que corrige redações no modelo ENEM com análises detalhadas.
                </div>

              </div>
            </div>

            {/* ITEM 2 */}
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button className="accordion-button collapsed" type="button"
                  data-bs-toggle="collapse" data-bs-target="#collapseTwo">

                  <span className="faqLeftIcon">?</span>
                  <span className="faqText">A plataforma corrige redações no ENEM?</span>
                  <span className="faqIcon">
                    <i className="bi bi-caret-down"></i>
                    <i className="bi bi-caret-down-fill"></i>
                  </span>

                </button>
              </h2>

              <div id="collapseTwo" className="accordion-collapse collapse"
                data-bs-parent="#accordionExample">

                <div className="accordion-body">
                  Sim! Segue as 5 competências do ENEM para avaliação completa.
                </div>

              </div>
            </div>

            {/* ITEM 3 */}
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button className="accordion-button collapsed" type="button"
                  data-bs-toggle="collapse" data-bs-target="#collapseThree">

                  <span className="faqLeftIcon">?</span>
                  <span className="faqText">A IA realmente explica meus erros?</span>
                  <span className="faqIcon">
                    <i className="bi bi-caret-down"></i>
                    <i className="bi bi-caret-down-fill"></i>
                  </span>

                </button>
              </h2>

              <div id="collapseThree" className="accordion-collapse collapse"
                data-bs-parent="#accordionExample">

                <div className="accordion-body">
                  Sim, ela explica cada erro e sugere melhorias práticas para sua escrita.
                </div>

              </div>
            </div>

            {/* ITEM 4 */}
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button className="accordion-button collapsed" type="button"
                  data-bs-toggle="collapse" data-bs-target="#collapseFour">

                  <span className="faqLeftIcon">?</span>
                  <span className="faqText">Posso praticar redações ilimitadas?</span>
                  <span className="faqIcon">
                    <i className="bi bi-caret-down"></i>
                    <i className="bi bi-caret-down-fill"></i>
                  </span>

                </button>
              </h2>

              <div id="collapseFour" className="accordion-collapse collapse"
                data-bs-parent="#accordionExample">

                <div className="accordion-body">
                  Sim, dependendo do plano você pode enviar várias redações e acompanhar sua evolução.
                </div>

              </div>
            </div>

            {/* ITEM 5 */}
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button className="accordion-button collapsed" type="button"
                  data-bs-toggle="collapse" data-bs-target="#collapseFive">

                  <span className="faqLeftIcon">?</span>
                  <span className="faqText">A correção é instantânea?</span>
                  <span className="faqIcon">
                    <i className="bi bi-caret-down"></i>
                    <i className="bi bi-caret-down-fill"></i>
                  </span>

                </button>
              </h2>

              <div id="collapseFive" className="accordion-collapse collapse"
                data-bs-parent="#accordionExample">

                <div className="accordion-body">
                  Sim! A IA analisa em segundos e entrega uma avaliação completa.
                </div>

              </div>
            </div>

            {/* ITEM 6 */}
            <div className="accordion-item">
              <h2 className="accordion-header">
                <button className="accordion-button collapsed" type="button"
                  data-bs-toggle="collapse" data-bs-target="#collapseSix">

                  <span className="faqLeftIcon">?</span>
                  <span className="faqText">A nota é parecida com o ENEM real?</span>
                  <span className="faqIcon">
                    <i className="bi bi-caret-down"></i>
                    <i className="bi bi-caret-down-fill"></i>
                  </span>

                </button>
              </h2>

              <div id="collapseSix" className="accordion-collapse collapse"
                data-bs-parent="#accordionExample">

                <div className="accordion-body">
                  A plataforma usa critérios inspirados no ENEM para gerar uma estimativa próxima da nota real.
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" strategy="afterInteractive"/>
  </>);
}