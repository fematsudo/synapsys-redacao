'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

import { loginUsuario } from '../services/api';

import './login.css';

export default function Login() {

  const router = useRouter();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const [popuplogin, setPopup] = useState({show: false,message: '',type: ''});

  function showPopup(message, type = 'error') {
  setPopup({
      show: true,
      message,
      type,
      anim: 'fadeIn'
    });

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
  
  async function handleLogin(e) {
    e.preventDefault();

    const emailLimpo = email.trim().toLowerCase();
    const senhaLimpa = senha.trim();
    const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.com$/;

    if (!email || !senha) {
      showPopup('Preencha todos os campos!', 'error');
      return;
    }
    
    if (!emailLimpo) {
      showPopup('O email é obrigatório', 'error');
      return;
    }

    if (/\s/.test(emailLimpo)) {
      showPopup('O email não pode conter espaços', 'error');
      return;
    }

    if (!emailRegex.test(emailLimpo)) {
      showPopup('Email inválido', 'error');
      return;
    }

    if (!senhaLimpa) {
      showPopup('A senha é obrigatória', 'error');
      return;
    }

    try {
      setLoading(true);

      const resposta = await loginUsuario({email: emailLimpo, senha: senhaLimpa});

      localStorage.setItem('token', resposta.dados.token);

      showPopup('Login realizado com sucesso!', 'success');

      setTimeout(() => {
        router.push('/');
      }, 1000);

    } catch (error) {

      console.log(error);

      const msg = error?.response?.data?.mensagem || error.message;

      if (msg.includes('Usuário não encontrado')) {
        showPopup('Usuário inexistente', 'error');
      } else if (msg.includes('Senha incorreta')) {
        showPopup('Senha incorreta', 'error');
      } else if (msg.includes('Email incorreto')) {
        showPopup('Email incorreto', 'error');
      } else {
        showPopup(msg || 'Erro ao fazer login', 'error');
      }

    } finally {
      setLoading(false);
    }
  }

    return (<>
    <div className='pagina-login'>

      {/* POP UP */}
      {popuplogin.show && (
        <div className={`popup-login ${popuplogin.type} ${popuplogin.anim}`}>
          {popuplogin.message}
        </div>
      )}

            
      <div className="container vh-100 d-flex align-items-center justify-content-center">
        <div className="login-card">
          <div className="row w-100 justify-content-center login-wrapper">

            {/* IMAGEM LOGO */}
            <div className="z-3 position-absolute p-5 rounded-3" style={{ top: "-5%", left: "83%", transform: "translate(-50%, -50%)" }}>
              <span>
                <img style={{ width: "150px", height: "auto", backgroundColor: "rgba(10, 25, 40, 0.88)", borderRadius:"50%" }} src={"./Logo Synapsys.png"}/>
              </span>
            </div>



            {/* ÁREA ESQUERDA */}
            <div className="col-md-4 text-white left-side">
              <h6 style={{marginTop: "25px", fontSize: "13px"}} className="text-uppercase subtitle">Conecte-se com sua</h6>
              <h1 className="fw-bold title"><span>JORNADA</span></h1>
              <h1 className="fw-bold title"><span>ACADÊMICA</span></h1>

              <p className="text-white-50 mt-3">
                Acompanhe suas redações, notas e evolução em um só lugar.
              </p>
            </div>

            <div className="col-md-1 d-flex justify-content-center align-items-center">
              <div className="vr divider"></div>
            </div>

             {/* ÁREA DIREITA */}
            <div className="col-md-5 form-area">

              {/* FORMULÁRIO */}
              <form onSubmit={handleLogin}>

                {/* EMAIL */}
                <div className="mb-3">
                  <label style={{marginLeft: "20px"}} className="form-label text-white">Email</label>

                  <input style={{marginLeft: "20px"}} type="email" className="form-control input-style" placeholder="Digite seu email" value={email} onChange={(e) => setEmail(e.target.value)}/>
                </div>

                {/* SENHA */}
                <div className="mb-3">
                  <label style={{marginLeft: "20px"}} className="form-label text-white">Senha</label>

                  <input style={{marginLeft: "20px"}} type="password" className="form-control input-style" placeholder="Digite sua senha" value={senha} onChange={(e) => setSenha(e.target.value)}/>
                </div>

                {/* BOTÃO */}
                <button style={{marginLeft: "20px"}} type="submit" className="btn btn-login" >
                  {loading ? 'Entrando...' : 'Entrar'}
                </button>
              </form>

              {/* CADASTRAR-SE */}
              <Link href="/registrar" className='link-login'>Não possui um cadastro ainda?</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </>);
}
