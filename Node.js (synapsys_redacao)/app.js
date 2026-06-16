    import express from 'express';
    import cors from 'cors';
    import helmet from 'helmet';
    import dotenv from 'dotenv';
    import path from 'path';
    import { fileURLToPath } from 'url';

    // Importar rotas
    import authRotas from './routes/authRotas.js';
    import criptografiaRotas from './routes/criptografiaRotas.js';
    import competenciaRotas from './routes/competenciaRotas.js';
    import metaRotas from './routes/metaRotas.js';

    import redacaoRotas from './routes/redacaoRotas.js';
    import textoMotivadorRotas from './routes/textoMotivadorRotas.js';
    import temaRotas from './routes/temaRotas.js';
    import redacoesUsuarioRotas from './routes/redacoesUsuarioRotas.js';
    import iaChatRotas from './routes/iaChatRotas.js';

    // Importar middlewares
    import { logMiddleware } from './middlewares/logMiddleware.js';
    import { errorMiddleware } from './middlewares/errorMiddleware.js';

    // Carregar variáveis do arquivo .env
    dotenv.config();

    const app = express();
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);

    // Configurações do servidor
    const PORT = process.env.PORT || 3000;

    // Middlewares globais
    app.use(helmet()); // Segurança HTTP

    // Configuração CORS global
    app.use(cors({
        origin: '*', // Permitir todas as origens. Ajuste conforme necessário. Ex.: 'http://meufrontend.com'
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'], // Métodos permitidos
        allowedHeaders: ['Content-Type', 'Authorization'], // Cabeçalhos permitidos
        preflightContinue: false, // Não passar para o próximo middleware
        optionsSuccessStatus: 200 // Responder com 200 para requisições OPTIONS
    }));

    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    //  Servir arquivos estáticos
    app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

    // Rotas da API
    app.use('/api/auth', authRotas);
    app.use('/api/criptografia', criptografiaRotas);
    app.use('/api/competencias', competenciaRotas);
    app.use('/api/metas', metaRotas);
    app.use('/api/redacoes', redacaoRotas);
    app.use('/api/textos_motivadores', textoMotivadorRotas);
    app.use('/api/tema', temaRotas);
    app.use('/api/redacoes-usuario', redacoesUsuarioRotas);
    app.use('/api/ia/chat', iaChatRotas);
    

    // Rota raiz
    app.get('/', (req, res) => {
        res.json({
            sucesso: true,
            mensagem: 'API de Produtos - Sistema de Gestão',
            versao: '1.0.0',
            rotas: {
                autenticacao: '/api/auth',
                produtos: '/api/produtos',
                criptografia: '/api/criptografia'
            },
            documentacao: {
                login: 'POST /api/auth/login',
                registrar: 'POST /api/auth/registrar',
                perfil: 'GET /api/auth/perfil',
                infoCriptografia: 'GET /api/criptografia/info',
                cadastrarUsuario: 'POST /api/criptografia/cadastrar-usuario'
            }
        });
    });

    // Middleware para tratar rotas não encontradas
    app.use('*', (req, res) => {
        res.status(404).json({
            sucesso: false,
            erro: 'Rota não encontrada',
            mensagem: `A rota ${req.method} ${req.originalUrl} não foi encontrada`
        });
    });

    // Middleware global de tratamento de erros (deve ser o último)
    app.use(errorMiddleware);

    // Iniciar servidor
    app.listen(PORT, () => {
        console.log(`Acesse: http://localhost:${PORT}`);
        console.log(`API de Produtos - Sistema de Gestão`);
        console.log(`Ambiente: ${process.env.NODE_ENV || 'development'}`);
    });

    export default app;

