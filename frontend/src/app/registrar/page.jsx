'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { cadastrarUsuario } from '../services/api';

import './cadastro.css';

export default function Cadastro() {

  const router = useRouter();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const [popup, setPopup] = useState({show: false, message: '', type: '', anim: ''});

  async function cadastrar(e) {
    e.preventDefault();

    if (!nome || !email || !senha) {
      showPopup('Preencha todos os campos!', 'error');
      return;
    }

    try {
      setLoading(true);

      const resposta = await cadastrarUsuario({ nome, email, senha });

      console.log(resposta);
      showPopup(resposta.mensagem || 'Usuário cadastrado com sucesso!', 'success');

      setNome('');
      setEmail('');
      setSenha('');

      setTimeout(() => {
        router.push('/login');
      }, 800);

    } catch (error) {
      console.log(error);

      const msg = error?.response?.data?.mensagem || error.message;

      showPopup(msg || 'Erro ao cadastrar usuário', 'error');

    } finally {
      setLoading(false);
    }
  }

    
  function showPopup(message, type = 'error') {
  setPopup({show: true, message, type, anim: 'fadeIn'});

  setTimeout(() => {
    setPopup(prev => ({
      ...prev, 
      anim: 'fadeOut'
    }));
  }, 2500);

  setTimeout(() => {
    setPopup({
      show: false,
      message: '',
      type: '',
      anim: ''
    });
  }, 3000);
}

  return (<>
  <div className='pagina-cadastro'>

    {/* POPUP */}
    {popup.show && (
      <div className={`popup-cadastro ${popup.type} ${popup.anim}`}>
        {popup.message}
      </div>
    )}

    <div className="container vh-100 d-flex align-items-center justify-content-center">
      <div className="cadastro-card">

        {/* IMAGEM LOGO */}
        <div className="position-absolute" >
           <img className='img-logo' src={"./Logo Synapsys.png"}/>
        </div>

        {/* ESQUERDA - TEXTO */}
        <div className="row w-100 justify-content-center cadastro-wrapper">
          <div className="col-md-4 text-white left-side">
            <h6 className="subtitulo">Crie sua conta e</h6>
            <h1 className="fw-bold titulo">Comece sua <span>JORNADA</span></h1>
            <h1 className="fw-bold titulo"><span>ACADÊMICA</span></h1>
            
            <p className="text-white-50 mt-3">Leve sua escrita para o próximo nível com feedback inteligente.</p>
          </div>

          {/* LINHA CENTRAL */}
          <div className="col-md-1 d-flex justify-content-center align-items-center">
            <div className="vr linha-cadastro"></div>
          </div>

          {/* FORMULÁRIO */}
          <div className="col-md-5 form-area">
            <form className="cadastro-form" onSubmit={cadastrar}>

              {/* NOME */}
              <div className="mb-3">
                <label className="form-label text-white">Nome completo</label>
                <input type="text" className="form-control input-style" placeholder="Digite seu nome" value={nome} onChange={(e) => setNome(e.target.value)}/>
              </div>

              {/* EMAIL */}
              <div className="mb-3">
                <label className="form-label text-white">Email</label>
                <input type="email" className="form-control input-style" placeholder="Digite seu email" value={email} onChange={(e) => setEmail(e.target.value)}/>
              </div>

              {/* SENHA */}
              <div className="mb-3">
                <label className="form-label text-white">Senha</label>
                <input type="password" className="form-control input-style" placeholder="Digite sua senha" value={senha} onChange={(e) => setSenha(e.target.value)}/>
              </div>

              {/* BOTÃO */}
              <button type="submit" className="btn btn-cadastro" disabled={loading}>
                {loading ? 'Cadastrando...' : 'Cadastrar'}
              </button>
            </form>

            {/* REALIZAR LOGIN */}
            <Link href="/login" className='link-cadastro'>Já possui um cadastro? Faça login</Link>
          </div>
        </div>
      </div>
    </div>
    </div>
  </>);
}