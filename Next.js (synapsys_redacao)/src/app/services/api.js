const API_URL = 'http://localhost:3000/api';

// PERFIL
// REGISTRAR PERFIL
export async function cadastrarUsuario(data) {
    const response = await fetch(`${API_URL}/auth/registrar`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    });

    const resultado = await response.json();

    if (!response.ok) {
        throw new Error(resultado.mensagem || 'Erro ao cadastrar usuário');
    }

    return resultado;
}

// LOGIN PERFIL
export async function loginUsuario(data) {
    const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    });

    const resultado = await response.json();

    if (!response.ok) {
        throw new Error(resultado.mensagem || 'Erro ao fazer login');
    }

    return resultado;
}

// BUSCAR PERFIL
export async function buscarPerfil() {

    const token = localStorage.getItem('token');

    const response = await fetch(`${API_URL}/auth/perfil`,{
        headers: {Authorization: `Bearer ${token}`}
    });

    const resultado = await response.json();

    if (!response.ok) {
        throw new Error( resultado.mensagem || 'Erro ao buscar perfil');
    }

    return resultado.dados;
}

// EDITAR PERFIL
export async function atualizarPerfil(data) {

    const token = localStorage.getItem('token');

    const response = await fetch(`${API_URL}/auth/perfil`, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json', Authorization: `Bearer ${token}`},
        body: JSON.stringify(data)
    });

    const resultado = await response.json();

    if (!response.ok) {
        throw new Error(resultado.mensagem || 'Erro ao atualizar perfil');
    }

    return resultado;
}

// LOGOUT PERFIL
export function logout() {
    localStorage.removeItem('token');
}

// DELETAR PERFIL
export async function deletarPerfil() {
    const token = localStorage.getItem('token');

    const response = await fetch(`${API_URL}/auth/perfil`, {
        method: 'DELETE',
        headers: {Authorization: `Bearer ${token}`}
    });

    const resultado = await response.json();

    if (!response.ok) {
        throw new Error(resultado.mensagem || 'Erro ao deletar perfil');
    }

    return resultado;
}



// COMPETENCIAS
// LISTA COMPETENCIAS
export async function buscarCompetencias() {

    const response = await fetch(`${API_URL}/competencias`)
    const resultado = await response.json();

    if (!response.ok) {
        throw new Error(resultado.mensagem || 'Erro ao buscar competências');
    }

    return resultado;
}








// REDAÇÕES
export async function buscarRedacoes() {
    const token = localStorage.getItem('token');

    const response = await fetch(`${API_URL}/redacoes`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const resultado = await response.json();

    if (!response.ok) {
        throw new Error(resultado.mensagem || 'Erro ao buscar redações');
    }

    return resultado;
}




// METAS
// CRIAR META
export async function criarMeta(data) {

    const token = localStorage.getItem('token');

    const response = await fetch(`${API_URL}/metas`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(data)
    });

    const resultado = await response.json();

    if (!response.ok) {
        throw new Error(
            resultado.mensagem || 'Erro ao criar meta'
        );
    }

    return resultado;
}

// LISTAR META
export async function buscarMetas() {
    const token = localStorage.getItem('token');

    const response = await fetch(`${API_URL}/metas`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const resultado = await response.json();

    if (!response.ok) {
        throw new Error(resultado.mensagem || 'Erro ao buscar metas');
    }

    return resultado;
}

// EDITAR META
export async function editarMeta(id, dados) {
    const token = localStorage.getItem('token');

    const response = await fetch(`${API_URL}/metas/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(dados)
    });

    return response.json();
}

// EXLUIR META
export async function excluirMeta(id) {
    const token = localStorage.getItem('token');

    const response = await fetch(`${API_URL}/metas/${id}`, {
        method: 'DELETE',
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.json();
}

// CONCLUIR META
export async function concluirMeta(metas_id) {

    const token = localStorage.getItem('token');

    const response = await fetch(
        `${API_URL}/metas/${metas_id}/concluir`,
        {
            method: 'PATCH',
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const resultado = await response.json();

    if (!response.ok) {

        throw new Error(
            resultado.mensagem
        );
    }

    return resultado;
}












export async function buscarTextosMotivadores(tema_id){

    const response = await fetch(
        `${API_URL}/textos_motivadores/${tema_id}`
    );

    const resultado = await response.json();

    if (!response.ok) {

        throw new Error(
            resultado.mensagem ||
            'Erro ao buscar textos motivadores'
        );

    }

    return resultado;
}





















// BUSCAR MÉDIAS
export async function buscarMedias(usuario_id) {

    const response = await fetch(
        `${API_URL}/medias-enem/${usuario_id}`
    );

    const resultado = await response.json();

    if (!response.ok) {
        throw new Error(resultado.mensagem);
    }

    return resultado;
}

// CRIAR MÉDIA
export async function criarMedia(dados) {

    const response = await fetch(
        `${API_URL}/medias-enem`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dados)
        }
    );

    const resultado = await response.json();

    if (!response.ok) {
        throw new Error(resultado.mensagem);
    }

    return resultado;
}

// EXCLUIR MÉDIA
export async function excluirMedia(id) {

    const response = await fetch(
        `${API_URL}/medias-enem/${id}`,
        {
            method: 'DELETE'
        }
    );

    const resultado = await response.json();

    if (!response.ok) {
        throw new Error(resultado.mensagem);
    }

    return resultado;
}

export async function buscarTemaPorId(id) {

    const resposta = await fetch(
        `${API_URL}/tema/${id}`
    );

    const resultado = await resposta.json();

    if (!resposta.ok) {

        throw new Error(resultado.mensagem);

    }

    return resultado;

}






export async function salvarRedacao(dados) {
    const token = localStorage.getItem('token');

    if (!token) {
        throw new Error('Usuário não autenticado (token ausente)');
    }

    console.log("Enviando req com token " + token);
    

    const response = await fetch(`${API_URL}/redacoes-usuario`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(dados)
    });

    const resultado = await response.json();

    return resultado;
}

export async function buscarRedacao(tema_id) {
    const token = localStorage.getItem('token');

    const response = await fetch(
        `${API_URL}/redacoes-usuario/${tema_id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return await response.json();
}

export async function corrigirRedacao(redacoes_id) {

    const response = await fetch(
        `${API_URL}/redacoes-usuario/${redacoes_id}/corrigir`,
        {
            method: 'POST'
        }
    );

    const resultado = await response.json();

    if (!response.ok) {
        throw new Error(resultado.mensagem);
    }

    return resultado;
}

export async function buscarCorrecao(redacoes_id) {
    const response = await fetch(
        `${API_URL}/redacoes-usuario/${redacoes_id}/correcao?t=${Date.now()}`,
        {
            cache: 'no-store'
        }
    );

    const resultado = await response.json();

    if (!response.ok) {
        throw new Error(resultado.mensagem);
    }

    return resultado;
}




export async function enviarMensagemChat(mensagem) {
    try {
        // 🎯 Forçando a URL exata do seu backend Node.js
        const response = await fetch(`${API_URL}/ia/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ mensagem }),
        });

        // Se der erro 404 ou 500, capturamos o HTML aqui para inspecionar no console
        if (!response.ok) {
            const textoErro = await response.text();
            console.error("O servidor respondeu com erro crítico:", textoErro);
            throw new Error(`Erro no servidor: ${response.status}`);
        }

        const dados = await response.json();
        return dados; 
    } catch (erro) {
        console.error("Erro na requisição do chat:", erro);
        throw erro;
    }
}





export async function buscarDashboardRedacoes() {
    const token = localStorage.getItem('token');

    const res = await fetch(`${API_URL}/metas/dashboard`, {
        headers: {
            Authorization: token ? `Bearer ${token}` : ''
        }
    });

    const resultado = await res.json();

    if (!res.ok) {
        throw new Error(resultado.mensagem || 'Erro ao buscar dashboard');
    }

    return resultado;
}