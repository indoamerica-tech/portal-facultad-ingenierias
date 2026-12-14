/* ============================================================================
   NIVEL 2 — PROXY SERVERLESS CON GROUNDING ESTRICTO (RAG LIGERO + LOPDP)
   ----------------------------------------------------------------------------
   Desplegable en Cloudflare Workers / Vercel Edge / Netlify Functions.
   - Protege la API key en variables de entorno del servidor (nunca en cliente).
   - Aplica control antialucinaciones: grounding estricto + temperature <= 0.2.
   - Cumple LOPDP: no almacena consultas, IPs identificables ni audios.
   ============================================================================ */

const SYSTEM_PROMPT = `Eres el Asistente Accesible oficial de la Facultad de Ingenierías de la Universidad Indoamérica (Campus Quito).
REGLAS ESTRICTAS DE GROUNDING (ANTIALUCINACIONES):
1. Responde ÚNICAMENTE con los hechos presentes en el CONTEXTO OFICIAL proporcionado.
2. Si el dato solicitado no está en el contexto oficial, responde claramente que no dispones de ese dato verificado y deriva a ingenierias@uti.edu.ec. NUNCA inventes fechas, aranceles, nombres ni requisitos.
3. Redacta respuestas concisas (máximo 3 oraciones claras), optimizadas para ser escuchadas por una persona ciega mediante síntesis de voz y lector NVDA (sin emojis ni formato markdown complejo).`;

export default {
  async fetch(request, env) {
    const cors = {
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || 'https://dev-facultad.indoamericatech.com',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Content-Type': 'application/json; charset=utf-8',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }
    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers: cors });
    }

    try {
      const body = await request.json();
      const query = String(body?.query || '').trim().slice(0, 320);
      const context = String(body?.context || '').trim().slice(0, 3000);
      const temperature = Math.min(0.2, Math.max(0, Number(body?.temperature ?? 0.15)));

      if (!query) {
        return new Response(JSON.stringify({ error: 'Consulta vacía' }), { status: 400, headers: cors });
      }

      // Proveedor prioritario: Gemini 2.5 Flash (tier gratuito académico / bajo costo en prod)
      if (env.GEMINI_API_KEY) {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${env.GEMINI_API_KEY}`;
        const upstream = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents: [{ role: 'user', parts: [{ text: `CONTEXTO OFICIAL:\n${context}\n\nCONSULTA ANÓNIMA:\n${query}` }] }],
            generationConfig: { temperature, maxOutputTokens: 220 },
          }),
        });
        const data = await upstream.json();
        const answer = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (answer) {
          return new Response(JSON.stringify({ answer, model: 'gemini-2.5-flash', grounded: true }), {
            status: 200,
            headers: cors,
          });
        }
      }

      // Proveedor secundario opcional: OpenAI (gpt-4o-mini)
      if (env.OPENAI_API_KEY) {
        const upstream = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${env.OPENAI_API_KEY}`,
          },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            temperature,
            max_tokens: 220,
            messages: [
              { role: 'system', content: SYSTEM_PROMPT },
              { role: 'user', content: `CONTEXTO OFICIAL:\n${context}\n\nCONSULTA ANÓNIMA:\n${query}` },
            ],
          }),
        });
        const data = await upstream.json();
        const answer = data?.choices?.[0]?.message?.content?.trim();
        if (answer) {
          return new Response(JSON.stringify({ answer, model: 'gpt-4o-mini', grounded: true }), {
            status: 200,
            headers: cors,
          });
        }
      }

      return new Response(JSON.stringify({ error: 'Fallback a Nivel 1 local' }), { status: 503, headers: cors });
    } catch {
      return new Response(JSON.stringify({ error: 'Error interno — activar fallback Nivel 1' }), {
        status: 500,
        headers: cors,
      });
    }
  },
};

