'use client';

import { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';

import './iaSynapsys.css';

export default function TelaIA() {
  const [mensagens, setMensagens] = useState([{ id: 1, sender: 'ai', texto: 'Olá! Sou a Synapsys IA. Como posso te ajudar com seus estudos hoje?' }]);
  const [input, setInput] = useState('');
  const [carregando, setCarregando] = useState(false);
  const mensagensRef = useRef(null);

  useEffect(() => {
    mensagensRef.current?.scrollTo({
      top: mensagensRef.current.scrollHeight,
      behavior: 'smooth'
    });
  }, [mensagens, carregando]);

  
  const enviarMensagemTexto = async (textoParaEnviar) => {
    if (!textoParaEnviar.trim() || carregando) return;

    setMensagens((prev) => [
      ...prev,
      { id: Date.now(), sender: 'user', texto: textoParaEnviar }
    ]);

    setCarregando(true);

    try {
      const response = await fetch('http://localhost:3000/api/ia/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ mensagem: textoParaEnviar }),
      });

      const dados = await response.json();

      if (response.ok) {
        setMensagens((prev) => [
          ...prev,
          { id: Date.now() + 1, sender: 'ai', texto: dados.resposta }
        ]);
      } else {
        throw new Error(dados.mensagem || 'Erro na resposta do servidor');
      }

    } catch (erro) {
      console.error(erro);
      setMensagens((prev) => [
        ...prev,
        {id: Date.now() + 1, sender: 'ai', texto: 'Houve um erro de conexão. Poderia tentar enviar novamente?'}
      ]);
    } finally {
      setCarregando(false);
    }
  };

  const lidarComEnvioBotao = (e) => {
    e.preventDefault();
    const mensagemUsuario = input;
    setInput('');
    enviarMensagemTexto(mensagemUsuario);
  };

  const lidarComKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      const mensagemUsuario = input;
      setInput('');
      enviarMensagemTexto(mensagemUsuario);
    }
  };

  return (<>
    <div className="ia-page">

      {/* HEADER */}
      <header className="ia-header">
        <div>
          <h2>Synapsys <i className="bi bi-robot"></i></h2>
          <span>ENEM · Redação</span>
        </div>
      </header>

      {/* CHAT AREA */}
      <main className="ia-chat">

        {/* MENSAGEM (IA E USUÁRIO) */}
        <div className="ia-mensagens" ref={mensagensRef}>
          {mensagens.map((msg) => (
            <div key={msg.id} className={`ia-msg-wrapper ${msg.sender}`}>
              <div className="ia-avatar">
                {msg.sender === 'ai' ? (
                  <img src="./Logo Synapsys.png" alt="Synapsys" />
                ) : (
                  <i className="bi bi-person-circle"></i>
                )}
              </div>

              <div className={`ia-msg ${msg.sender}`}>
                <ReactMarkdown>{msg.texto}</ReactMarkdown>
              </div>
            </div>
          ))}

          {carregando && (
            <div className="ia-msg ai" style={{ opacity: 0.6 }}>
              Digitando...
            </div>
          )}
        </div>

        {/* ÁREA PARA PERGUNTAS - IA */}
        <div className="ia-input-container">
          <div className="ia-input">
            <div className="ia-input-row">

              {/* TEXTAREA */}
              <textarea placeholder="Pergunte sobre redação do ENEM..." value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={lidarComKeyDown} disabled={carregando} rows={1}/>

              {/* BOTÃO */}
              <button onClick={lidarComEnvioBotao} disabled={!input.trim() || carregando}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ width: '18px', height: '18px' }}
                >
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </button>
            </div>
          </div>

          {/* INFORMAÇÕES IA */}
          <p className="hint">Especialista em redação do ENEM · Não responde outros assuntos</p>
        </div>
      </main>
    </div>
  </>);
}