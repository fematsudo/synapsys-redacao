'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import { buscarPerfil, atualizarPerfil, logout, deletarPerfil } from '../services/api';

import './perfil.css';

export default function Perfil() {

    const router = useRouter();
    const [popup, setPopup] = useState({ show: false, message: '', type: '', anim: '' });
    const [editando, setEditando] = useState(false);
    const [loading, setLoading] = useState(false);
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');

    useEffect(() => {
        carregarPerfil();
    }, []);

    function showPopup(message, type = 'error') {
        setPopup({ show: true, message, type, anim: 'fadeIn' });

        setTimeout(() => {
            setPopup(prev => ({ ...prev, anim: 'fadeOut' }));
        }, 2000);

        setTimeout(() => {
            setPopup({ show: false, message: '', type: '', anim: '' });
        }, 2300);
    }

    function handleLogout() {
        logout();
        showPopup('Até logo!', 'success');
        setTimeout(() => router.push('/login'), 800);
    }

    async function carregarPerfil() {
        try {
            const user = await buscarPerfil();
            setNome(user.nome);
            setEmail(user.email);
            if (user.telefone) setTelefone(user.telefone);
        } catch (err) {
            router.push('/login');
        }
    }

    async function salvar() {
        try {
            setLoading(true);
            await atualizarPerfil({ nome, email });
            showPopup('Perfil atualizado com sucesso!', 'success');
            setEditando(false);
            await carregarPerfil();
        } catch (err) {
            showPopup(err.message || 'Erro ao atualizar perfil', 'error');
        } finally {
            setLoading(false);
        }
    }

    async function cancelar() {
        setEditando(false);
        await carregarPerfil();
    }

    async function handleDeletarPerfil() {
        if (!window.confirm('Tem certeza que deseja deletar sua conta? Essa ação não pode ser desfeita.')) return;

        try {
            setLoading(true);
            await deletarPerfil();
            localStorage.removeItem('token');
            showPopup('Conta deletada com sucesso', 'success');
            setTimeout(() => router.push('/registrar'), 800);
        } catch (err) {
            showPopup(err.message || 'Erro ao deletar conta', 'error');
        } finally {
            setLoading(false);
        }
    }

    return (<>
        <div className="perfil-page">

            {/* IMAGEM LOGO */}
            {popup.show && (
                <div className={`popup-perfil ${popup.type} ${popup.anim}`}>
                    {popup.message}
                </div>
            )}

            {/* ÁREA REDACAO */}
            <div className="perfil-card">
                <div className='perfil-avatar'>
                    <svg
                        width="75"
                        height="75"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#46c6f8"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M20 21a8 8 0 0 0-16 0" />
                        <circle cx="12" cy="7" r="4.2" />
                    </svg>
                </div>

                <div className='perfil-content'>
                    {/* TÍTULO */}
                    <h1 className='perfil-title'>{editando ? 'EDITAR PERFIL' : 'MEU PERFIL'}</h1>

                    {/* FORMULÁRIO */}
                    <div className='perfil-fields'>

                        {/* NOME */}
                        <div className='perfil-field'>
                            <p className='perfil-label'>NOME</p>
                            {!editando ? (
                                <p className='perfil-value'>{nome || 'Não informado'}</p>
                            ) : (
                                <input className='perfil-input' value={nome} onChange={e => setNome(e.target.value)} />
                            )}
                        </div>

                        {/* EMAIL */}
                        <div className='perfil-field'>
                            <p className='perfil-label'>EMAIL</p>
                            {!editando ? (
                                <p className='perfil-value'>{email || 'Não informado'}</p>
                            ) : (
                                <input className='perfil-input' value={email} onChange={e => setEmail(e.target.value)} />
                            )}
                        </div>
                    </div>

                    {/* BOTÕES */}
                    <div className='actions'>

                        {/* EDITAR */}
                        {!editando ? (
                            <button className='btn-editar' onClick={() => setEditando(true)}>
                                <i className="bi bi-person-fill-gear"></i> Editar
                            </button>
                        ) : (<>
                            
                            {/* SALVAR */}
                            <button className='btn-salvar' onClick={salvar} disabled={loading}>
                                <i className="bi bi-person-fill-check"></i> Salvar
                            </button>

                            {/* CANCELAR */}
                            <button className='btn-cancelar' onClick={cancelar}>
                                <i className="bi bi-person-fill-slash"></i> Cancelar
                            </button>
                        </>)}

                        {/* SAIR */}
                        <button className='btn-sair' onClick={handleLogout}>
                            <i className="bi bi-person-fill-dash"></i> Sair
                        </button>

                        {/* DELETAR */}
                        <button className='btn-deletar' onClick={handleDeletarPerfil}>
                            <i className="bi bi-person-fill-x"></i> Deletar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </>);
}