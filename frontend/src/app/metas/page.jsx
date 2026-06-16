'use client';

import { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';

import { criarMeta, buscarMetas, editarMeta, excluirMeta, concluirMeta, buscarDashboardRedacoes } from "../services/api";

import "bootstrap-icons/font/bootstrap-icons.css";
import "./metas.css";

export default function Dashboard() {

  const router = useRouter();
  const [stats, setStats] = useState({ redacoesSemana: 0, mediaNotas: 0 });
  const [popup, setPopup] = useState({ show: false, message: '', type: '', anim: ''});
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [prazo, setPrazo] = useState('');
  const [metas, setMetas] = useState([]);
  const [editandoId, setEditandoId] = useState(null);
  const [openPopup, setOpenPopup] = useState(false);
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  const usuario_id = token ? JSON.parse(atob(token.split('.')[1])).id : null;
  const totalMetas = metas.length;
  const metasConcluidas = metas.filter(m => m.concluida).length;
  const progressoMetas = totalMetas ? (metasConcluidas / totalMetas) * 100 : 0;
  const [logado, setLogado] = useState(false);

  let popupTimer;

  useEffect(() => {
    carregarMetas();
  }, []);

  useEffect(() => {
    async function load() {
      try {
        const data = await buscarDashboardRedacoes();

        console.log("Dados recebidos:", data);

        setStats({
          redacoesSemana: data.redacoesSemana,
          mediaNotas: data.mediaNotas
        });

      } catch (erro) {
        console.log("Erro ao carregar dashboard", erro);
      }
    }

    if (usuario_id) {
      load();
    }
  }, [usuario_id]);

  useEffect(() => {
    if (openPopup) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [openPopup]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setLogado(!!token);
  }, []);


  function showPopup(message, type = 'error') {
    clearTimeout(popupTimer);

    setPopup({
      show: true,
      message,
      type,
      anim: 'toast-fade-in'
    });

    popupTimer = setTimeout(() => {
      setPopup(prev => ({
        ...prev,
        anim: 'toast-fade-out'
      }));
    }, 1200);

    popupTimer = setTimeout(() => {
      setPopup({
        show: false,
        message: '',
        type: '',
        anim: ''
      });
    }, 1630);
  }

  function getStatusClass(meta) {
    if (meta.concluida) {
      return "green-status";
    }

    const hoje = new Date();
    const prazo = new Date(meta.prazo);

    if (prazo < hoje) {
      return "red-status";
    }
    
    return "yellow-status";
  }

  function getStatus(meta) {
    if (meta.concluida) return "CONCLUÍDO";

    const hoje = new Date();
    const prazo = new Date(meta.prazo);

    if (prazo < hoje) return "ATRASADO";

    return "EM ANDAMENTO";
  }

  
  async function carregarMetas() {
    try {
      const dados = await buscarMetas();
      setMetas(dados);

    } catch (erro) {
      console.log(erro);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const tituloLimpo = titulo.trim();
    const descricaoLimpa = descricao.trim();

    if (tituloLimpo.length < 2) {
      showPopup('Título inválido. O título precisa conter no mínimo 2 caracteres.', 'error');
      return;
    }

    if (descricaoLimpa.length < 2) {
      showPopup('Descrição inválida. A descrição precisa conter no mínimo 2 caracteres.', 'error');
      return;
    }

    if (!prazo) {
      showPopup('É necessário selecionar um prazo.', 'error');
      return;
    }

    try {
      const dados = { usuario_id, titulo: tituloLimpo, descricao: descricaoLimpa, prazo };

      if (editandoId) {
          await editarMeta(editandoId, dados);
          showPopup('Meta atualizada!', 'success');
      } else {
          await criarMeta(dados);
          showPopup('Meta criada com sucesso!', 'success');
      }

      setTitulo('');
      setDescricao('');
      setPrazo('');
      setEditandoId(null);
      setOpenPopup(false);

      carregarMetas();

    } catch (erro) {
        console.log(erro);
    }
  }

  async function handleEditar(meta) {
    setTitulo(meta.titulo);
    setDescricao(meta.descricao);
    setPrazo(meta.prazo);
    setEditandoId(meta.metas_id);
    setOpenPopup(true);
  }

  async function handleExcluir(id) {
    if (!confirm('Tem certeza que deseja excluir essa meta?')) return;

    try {
      await excluirMeta(id);
      carregarMetas();
      showPopup('Meta excluída com sucesso!', 'success');
    } catch (erro) {
      console.log(erro);
    }
  }

  async function marcarConcluida(id) {
    try {
      await concluirMeta(id);

      carregarMetas();

      showPopup('Meta atualizada!', 'success');

    } catch (erro) {
      console.log(erro);
      showPopup('Erro ao atualizar a meta', 'error');
    }
  }

  return (<>
    <div className="pagina-metas">

      {/* POP UP */}
      {popup.show && (
        <div className={`toast-notification ${popup.type} ${popup.anim}`}>
          {popup.message}
        </div>
      )}

      {/* MENSAGEM LOGIN */}
      {!logado && (
        <div className="visitor-warning">
          <i className="bi bi-info-circle-fill"></i>

          <span>Você está acessando como visitante. Para salvar progresso, notas e redações, é necessário criar uma conta.</span>

          <button className="visitor-login-btn" onClick={() => router.push('/login')}>
            Fazer login
          </button>
        </div>
      )}

      <div className="dashboard-page">

        {/* TÍTULO */}
        <div className="introducao">
          <span>VISÃO GERAL</span>
          <h1>Painel de Desempenho</h1>
          <p>Acompanhe sua evolução e visualize seu progresso nas metas.</p>
        </div>

        {/* CARDS */}
        <div className="container-card-dashboard">

          <div className="card-dashboard">
            <div className="card-dashboard-icone">
              <i className="bi bi-pencil-square"></i>
            </div>

            <div className="card-dashboard-info">
              <h2>{stats.mediaNotas}</h2>
              <p>Média das redações</p>
            </div>

            <i className="bi bi-award card-dashboard-icone-maior"></i>
          </div>

          <div className="card-dashboard">
            <div className="card-dashboard-icone">
              <i className="bi bi-patch-check"></i>
            </div>

            <div className="card-dashboard-info">
              <h2>{stats.redacoesSemana}</h2>
              <p>Redações realizadas</p>
            </div>

            <i className="bi bi-file-earmark-text card-dashboard-icone-maior"></i>
          </div>

          <div className="card-dashboard">
            <div className="card-dashboard-icone">
              <i className="bi bi-graph-up"></i>
            </div>

            <div className="card-dashboard-info">
              <h2>{progressoMetas.toFixed(0)}%</h2>
              <p>Progresso nos estudos</p>
            </div>

            <i className="bi bi-bar-chart-line card-dashboard-icone-maior"></i>
          </div>

          <div className="card-dashboard">
            <div className="card-dashboard-icone">
              <i className="bi bi-bullseye"></i>
            </div>

            <div className="card-dashboard-info">
              <h2>
                {metas.filter(meta => meta.concluida).length}/{metas.length}
              </h2>
              <p>Metas concluídas</p>
            </div>

            <i className="bi bi-list-check card-dashboard-icone-maior"></i>
          </div>

        </div>

        {/* METAS */}
        <div className="container-inferior">

          {/* METAS - HEADER */}
          <div className="metas-card">

            <div className="metas-header">
              <div>
                <span>ORGANIZAÇÃO & PERFORMANCE</span>
                <h2>Minhas metas</h2>
                <div className="metas-header-linha"></div>
              </div>

              <button className="botao-adicionar-metas" onClick={() => setOpenPopup(true)}>
                <i className="bi bi-plus add-icon"></i>
              </button>
            </div>

            {metas.map((meta) => (
              <div key={meta.metas_id} className="meta-item">

                {/* ESQUERDA - METAS */}
                <div className="meta-left">

                  <span>
                    <i className="bi bi-calendar3"></i>
                    {new Date(meta.prazo).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}
                  </span>

                  <div>
                    <h3 className="meta-title">{meta.titulo}</h3>

                    <div className="meta-info">
                      <p className="meta-descricao">{meta.descricao}</p>
                    </div>
                  </div>

                </div>

                {/* DIREITA - METAS */}
                <div className="meta-right">

                  <span className={`status ${getStatusClass(meta)}`}>
                    {getStatus(meta)}
                  </span>

                  <button className="action-btn green" onClick={() => marcarConcluida(meta.metas_id)} title={ meta.concluida ? "Marcar como não concluída" : "Concluir meta" }>
                    <i className={ meta.concluida ? "bi bi-check-square-fill" : "bi bi-check-square" }></i>
                  </button>

                  <button className="action-btn blue" onClick={() => handleEditar(meta)}>
                    <i className="bi bi-pencil-square"></i>
                  </button>

                  <button className="action-btn red" onClick={() => handleExcluir(meta.metas_id)}>
                    <i className="bi bi-trash3-fill"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* SIDE CONTENT */}
          <div className="side-content">

            {/* ÁREA IA */}
            <div className="tip-card">
              <div className="container-ia">

                <div className="container-icone-ia">
                  <i className="bi bi-robot"></i>
                </div>

                <div>
                  <h3>Conversar com a IA da Synapsys</h3>

                  <p>Tire dúvidas sobre qualquer tema, peça ajuda para suas redações do ENEM e receba explicações personalizadas de forma clara e direta, adaptadas ao seu nível de estudo e necessidade.</p>

                  <button className="botao-ia" onClick={() => router.push("/iaSynapsys")}>
                    Falar com a IA →
                  </button>
                </div>
              </div>
            </div>
            
            {/* ÁREA REDACAO */}
            <div className="challenge-card">
              <h2>Desafie-se!</h2>

              <p>Realize redações e acompanhe sua evolução em tempo real.</p>

              <button onClick={() => router.push("/redacao")}>
                Fazer redação →
              </button>

              <i className="bi bi-trophy trophy-icon"></i>
            </div>
          </div>
        </div>
      </div>

      {/* POPUP */}
      {openPopup && (
        <div className="popup-overlay">

          <div className="popup" onClick={(e) => e.stopPropagation()} >
            <div className="popup-header">

              <h2>{editandoId ? "Editar Meta" : "Nova Meta"}</h2>

              <button
                type="button"
                className="close-btn"
                data-tooltip="Cancelar"
                onClick={() => {
                  setOpenPopup(false);
                  setEditandoId(null);
                  setTitulo("");
                  setDescricao("");
                  setPrazo("");
                }}
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <input type="text" placeholder="Título da meta" value={titulo} onChange={(e) => setTitulo(e.target.value)}/>

              <textarea placeholder="Descrição da meta" value={descricao} onChange={(e) => setDescricao(e.target.value)}/>

              <input type="date" value={prazo} min={new Date().toISOString().split("T")[0]} onChange={(e) => setPrazo(e.target.value)}/>

              <button type="submit">
                {editandoId ? "Atualizar Meta" : "Criar Meta"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  </>);
}