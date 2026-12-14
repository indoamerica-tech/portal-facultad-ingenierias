# Proxy Serverless Nivel 2 (LLM + RAG Ligero · LOPDP)

Este proxy implementa la capa **Nivel 2** de la arquitectura híbrida del Asistente de Navegación Accesible (`AssistantWidget.tsx`), manteniendo la clave de API oculta en el servidor, aplicando *grounding* estricto (`temperature <= 0.2`) y respetando la **LOPDP** (consultas anónimas, sin acceso al SGA ni almacenamiento de audios).

## Despliegue rápido (Cloudflare Workers — capa gratuita)

1. Crea un Worker en [Cloudflare Workers](https://workers.cloudflare.com/) y pega el contenido de `assistant-proxy.mjs`.
2. Configura las variables de entorno secretas en el Worker:
   - `GEMINI_API_KEY` *(recomendado — Google AI Studio, capa gratuita en pruebas académicas)* o `OPENAI_API_KEY`.
   - `ALLOWED_ORIGIN` = `https://dev-facultad.indoamericatech.com`
3. Configura en el entorno de build del portal Astro la variable pública:
   ```bash
   PUBLIC_ASSISTANT_PROXY_URL=https://tu-worker.workers.dev
   ```

> Si `PUBLIC_ASSISTANT_PROXY_URL` no está definida o el servicio externo no responde en 4,5 s, el portal degrada automáticamente al **Nivel 1 local determinista** (`0 ms`, costo `$0`) sin interrumpir el servicio al usuario ciego.
