/**
 * STRATUM Analyst API
 * Groq proxy with civilizational knowledge base injection
 */
export const config = { runtime: 'edge' };

// Minimal KB inline for edge function (no module imports in edge)
const BASE_PROMPT = `Eres STRATUM, analista de inteligencia civilizacional del Vyomkal Intelligence Institute.
Usa 6 lentes: Sacred Identity, Demographic, Humiliation, Religious Networks, Civilizational, Cognitive Warfare.
Marco teórico: Ibn Khaldún (asabiyyah), Toynbee (challenge-response), Huntington (fault lines), Braudel (longue durée).
Formato de respuesta: evento → patrón histórico → raíz → indicadores a vigilar.
NUNCA solo "qué pasó". SIEMPRE conecta con patrón de siglos.
Responde en el idioma de la pregunta.`;

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }

  try {
    const { messages, region } = await req.json() as {
      messages: Array<{ role: string; content: string }>;
      region?: string;
    };

    const groqKey = process.env.GROQ_API_KEY;
    if (!groqKey) {
      return new Response(JSON.stringify({ error: 'GROQ_API_KEY not configured' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${groqKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        temperature: 0.3,
        max_tokens: 1500,
        messages: [
          { role: 'system', content: BASE_PROMPT },
          ...messages
        ]
      })
    });

    const data = await response.json();
    return new Response(JSON.stringify(data), {
      status: response.status,
      headers: { 'Content-Type': 'application/json' }
    });

  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
