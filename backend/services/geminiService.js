import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY_REDACAO
);

const model = genAI.getGenerativeModel({
    model: 'gemini-2.5-flash'
});

async function corrigirRedacaoIA(tema, conteudo) {

    const prompt = `
    Você é um corretor especialista em redações do ENEM.

    Tema da redação:
    "${tema}"

    Texto do aluno:
    """
    ${conteudo}
    """

    Avalie rigorosamente segundo as 5 competências do ENEM.

    Cada competência deve receber uma nota entre:
    0, 40, 80, 120, 160 ou 200.

    Retorne APENAS um JSON válido.

    {
    "nota_competencia_1": 0,
    "feedback_competencia_1": "",

    "nota_competencia_2": 0,
    "feedback_competencia_2": "",

    "nota_competencia_3": 0,
    "feedback_competencia_3": "",

    "nota_competencia_4": 0,
    "feedback_competencia_4": "",

    "nota_competencia_5": 0,
    "feedback_competencia_5": "",

    "nota_total": 0,

    "feedback_geral": ""
    }

    Não escreva explicações.
    Não escreva markdown.
    Não utilize \`\`\`json.
    Retorne somente o JSON.
    `;

    const response = await gerarComRetry(prompt);

    const textoLimpo = response
        .replace(/```json/g, '')
        .replace(/```/g, '')
        .trim();

    try {

        return JSON.parse(textoLimpo);

    } catch (error) {

        console.error('JSON inválido retornado pelo Gemini:');

        console.error(textoLimpo);

        throw new Error('A IA retornou uma resposta inválida.');

    }

}

async function gerarComRetry(prompt,tentativas = 3) {

    for (let i = 0; i < tentativas; i++) {

        try {

            const result = await model.generateContent(prompt);

            return result.response.text();

        } catch (error) {

            if (error.status === 503 && i < tentativas - 1) {

                console.log(`Tentativa ${i + 1} falhou. Tentando novamente em 5 segundos...`);

                await new Promise(resolve => setTimeout(resolve, 5000));

                continue;

            }

            throw error;
        }
    }
}

export { corrigirRedacaoIA };