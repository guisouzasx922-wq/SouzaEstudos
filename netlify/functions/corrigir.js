// netlify/functions/corrigir.js

const ENEM_SYSTEM_PROMPT = `Você é um corretor oficial de redações do ENEM e segue rigorosamente a matriz de referência de correção do INEP...`; // Cole aqui exatamente o mesmo prompt longo que você já tem no seu script.js

const CORRECAO_JSON_SCHEMA = {
    // Cole aqui exatamente o mesmo objeto do CORRECAO_JSON_SCHEMA que você já tem no seu script.js
};

exports.handler = async function (event, context) {
    // Bloqueia se não for uma requisição POST
    if (event.httpMethod !== "POST") {
        return { statusCode: 405, body: "Método Não Permitido" };
    }

    try {
        const { texto, tema } = JSON.parse(event.body);

        // Pega a chave secreta diretamente do servidor da Netlify
        const apiKey = process.env.EE_OPENAI_KEY;

        if (!apiKey) {
            return {
                statusCode: 500,
                body: JSON.stringify({ error: "A chave API do servidor não foi configurada na Netlify." })
            };
        }

        // Faz o fetch direto para a OpenAI a partir do servidor
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                temperature: 0.3,
                messages: [
                    { role: "system", content: ENEM_SYSTEM_PROMPT },
                    { role: "user", content: `Tema da redação: "${tema}"\n\nTexto do estudante:\n"""${texto}"""` },
                ],
                response_format: { type: "json_schema", json_schema: CORRECAO_JSON_SCHEMA },
            }),
        });

        if (!response.ok) {
            const errBody = await response.json().catch(() => null);
            const msg = (errBody && errBody.error && errBody.error.message) || `Erro ${response.status} na OpenAI.`;
            return { statusCode: response.status, body: JSON.stringify({ error: msg }) };
        }

        const data = await response.json();
        const content = data.choices?.[0]?.message?.content;

        if (!content) {
            return { statusCode: 500, body: JSON.stringify({ error: "A API não retornou conteúdo." }) };
        }

        // Retorna o resultado com sucesso para o seu front-end
        return {
            statusCode: 200,
            headers: { "Content-Type": "application/json" },
            body: content // Já é o JSON stringificado da correção
        };

    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({ error: error.message || "Erro interno no servidor." })
        };
    }
};