import { GoogleGenerativeAI } from '@google/generative-ai';

async function gerarComRetry( model, prompt, tentativas = 3) {

    for (let i = 0; i < tentativas; i++) {

        try {
            const resultado = await model.generateContent(prompt);
            return resultado.response.text();
        } catch (erro) {

            if (erro.status === 503 && i < tentativas - 1){
                console.log(`Tentativa ${i + 1} falhou. Tentando novamente em 5 segundos...`);
                await new Promise(resolve => setTimeout(resolve, 5000));
                continue;

            }
            throw erro;
        }

    }

}

export class IaChatController {

    static async enviarMensagem(req, res) {

        try {

            const { mensagem } = req.body;

            if (!mensagem) {
                return res.status(400).json({
                    mensagem: 'A mensagem está vazia.'
                });
            }

            const genAI = new GoogleGenerativeAI(
                process.env.GEMINI_API_KEY_CHAT
            );

            const model =
                genAI.getGenerativeModel({
                    model: 'gemini-2.5-flash'
                });

            const promptSistema = `
            Você é o Assistente de Redação IA da plataforma Synapsys.

            Seu objetivo é ajudar estudantes a melhorarem suas redações para o ENEM.

            Responda de forma clara, didática e use tópicos se necessário.

            Responda apenas dúvidas sobre:
            - ENEM
            - Redação
            - Gramática
            - Estrutura textual
            - Eixos temáticos

            Pergunta do usuário:
            ${mensagem}
            `;

            const respostaTexto = await gerarComRetry(model, promptSistema); 

            return res.status(200).json({
                resposta: respostaTexto
            });

        } catch (erro) {

            console.error(
                'Erro no chat da IA:',
                erro
            );

            if (erro.status === 429) {

                return res.status(429).json({
                    mensagem: 'Limite de requisições atingido. Tente novamente mais tarde.'
                });

            }

            if (erro.status === 503) {

                return res.status(503).json({
                    mensagem: 'A IA está temporariamente sobrecarregada. Tente novamente em alguns segundos.'
                });

            }

            return res.status(500).json({
                mensagem: 'Erro interno ao processar o chat.'
            });
        }
    }
}