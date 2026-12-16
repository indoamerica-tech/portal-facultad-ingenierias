import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  MessageCircle,
  X,
  Send,
  Sparkles,
  ArrowLeft,
  Bot,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  AudioLines,
  Square,
} from 'lucide-react';
import {
  ENTRY_TOPICS,
  TOPICS,
  VOICE_QUICK_TOPICS,
  resolveHybridQuery,
  type AssistantLink,
} from '../../data/assistantKnowledge';

/* ============================================================================
   ASISTENTE DE NAVEGACIÓN ACCESIBLE CON IA MULTIMODAL (CAPA 3)
   ----------------------------------------------------------------------------
   - Atajos globales de teclado:
     · Alt + A : Abrir / cerrar el asistente
     · Alt + V : Abrir directamente en Modo Voz (estilo ChatGPT Voice)
     · Escape  : Detener voz, cerrar y devolver el foco al botón activador
   - Arquitectura Híbrida: Nivel 1 (Local Determinista, 0 ms, $0, fallback)
     + Nivel 2 (Proxy Serverless LLM + RAG ligero sobre site.ts, T <= 0.2)
   - Salida dual accesible: región aria-live="polite" (NVDA) + síntesis de voz
   ============================================================================ */

type Message =
  | { kind: 'bot'; text: string; links?: AssistantLink[]; engine?: string }
  | { kind: 'user'; text: string };

type Mode = 'chat' | 'voice';

const GREETING: Message = {
  kind: 'bot',
  text: '¡Hola! Soy el Asistente Accesible de la Facultad de Ingenierías. Puedes escribir tu duda, usar los botones rápidos o activar el Modo Voz (Alt + V).',
};

export default function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>('chat');
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [options, setOptions] = useState<string[]>(ENTRY_TOPICS);
  const [typing, setTyping] = useState(false);
  const [nudge, setNudge] = useState(false);
  const [inputText, setInputText] = useState('');
  const [liveAnnouncement, setLiveAnnouncement] = useState('');
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [voiceTranscript, setVoiceTranscript] = useState(
    'Pulsa el orbe o elige un comando rápido para escuchar la respuesta oficial en voz alta.'
  );

  const recognitionRef = useRef<any>(null);
  const reduce = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const orbRef = useRef<HTMLButtonElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const timers = useRef<number[]>([]);

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  };

  const stopListening = () => {
    try {
      recognitionRef.current?.stop();
    } catch {
      /* noop */
    }
    setListening(false);
  };

  const speakResponse = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const esVoice =
      voices.find((v) => /es-EC|es-ES|es-MX|es-US|es-419/i.test(v.lang)) ||
      voices.find((v) => v.lang?.toLowerCase().startsWith('es'));
    if (esVoice) utter.voice = esVoice;
    utter.lang = esVoice?.lang || 'es-EC';
    utter.rate = 1.03;
    utter.pitch = 1.02;
    utter.onstart = () => setSpeaking(true);
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utter);
  };

  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
      stopSpeech();
      stopListening();
    },
    []
  );

  // Descubribilidad no visual (Mecanismo 1): anuncio automático único por sesión vía aria-live="polite"
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      if (window.sessionStorage.getItem('assistant_welcome_announced') === '1') return;
      const t = window.setTimeout(() => {
        window.sessionStorage.setItem('assistant_welcome_announced', '1');
        setLiveAnnouncement(
          'Portal de la Facultad de Ingenierías. Disponible Asistente de Voz con Inteligencia Artificial: presione Alt más V para hablar, Alt más A para chat de texto, o pulse Tab y Enter para activarlo ahora.'
        );
      }, 1200);
      timers.current.push(t);
    } catch {
      /* noop si sessionStorage está restringido */
    }
  }, []);

  // Descubribilidad no visual (Mecanismo 2): escuchar el enlace de salto prioritario (Tab #1)
  // Anuncia solo por aria-live="polite" para evitar solapamiento con NVDA / Narrador al abrir.
  useEffect(() => {
    const handleOpenVoice = () => {
      setNudge(false);
      setMode('voice');
      setAutoSpeak(true);
      setOpen(true);
      setLiveAnnouncement(
        'Asistente de voz activado. Pulsa Enter sobre el orbe para hablar o elige un comando rápido.'
      );
      const t = window.setTimeout(() => {
        orbRef.current?.focus();
      }, 130);
      timers.current.push(t);
    };

    window.addEventListener('open-assistant-voice', handleOpenVoice);
    return () => window.removeEventListener('open-assistant-voice', handleOpenVoice);
  }, []);

  // Atajos globales: Alt + A (siempre Modo Chat), Alt + V (siempre Modo Voz), Escape (Cerrar)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && (e.key === 'a' || e.key === 'A')) {
        e.preventDefault();
        setNudge(false);
        if (open && mode === 'chat') {
          stopSpeech();
          stopListening();
          setOpen(false);
          setLiveAnnouncement('Asistente cerrado.');
        } else {
          setMode('chat');
          setOpen(true);
          setLiveAnnouncement('Asistente en modo chat abierto. Escribe tu consulta o presiona Escape para cerrar.');
        }
      } else if (e.altKey && (e.key === 'v' || e.key === 'V')) {
        e.preventDefault();
        setNudge(false);
        if (open && mode === 'voice') {
          stopSpeech();
          stopListening();
          setOpen(false);
          setLiveAnnouncement('Modo voz cerrado.');
        } else {
          setMode('voice');
          setOpen(true);
          setAutoSpeak(true);
          setLiveAnnouncement('Modo voz accesible activado. Pulsa el orbe para hablar o elige un comando rápido.');
        }
      } else if (e.key === 'Escape' && open) {
        e.preventDefault();
        stopSpeech();
        stopListening();
        setOpen(false);
        setLiveAnnouncement('Asistente cerrado.');
        fabRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, mode]);

  // Enfocar control principal al abrir o cambiar de modo
  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => {
      if (mode === 'voice') {
        orbRef.current?.focus();
      } else {
        inputRef.current?.focus();
      }
    }, 110);
    timers.current.push(t);
  }, [open, mode]);

  // Nudge sutil tras 6 segundos
  useEffect(() => {
    if (open) return;
    const t = window.setTimeout(() => setNudge(true), 6000);
    timers.current.push(t);
    return () => clearTimeout(t);
  }, [open]);

  // Auto-scroll en modo chat
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduce ? 'auto' : 'smooth' });
  }, [messages, typing, reduce, mode]);

  const handleQuery = async (rawQuery: string, forceSpeak = false) => {
    const clean = rawQuery.trim();
    if (!clean) return;

    stopSpeech();
    setMessages((m) => [...m, { kind: 'user', text: clean }]);
    setInputText('');
    setOptions([]);
    setTyping(true);
    setVoiceTranscript(`Consultando: «${clean}»...`);

    const response = await resolveHybridQuery(clean);
    const delay = reduce ? 0 : 280;

    const t = window.setTimeout(() => {
      setTyping(false);
      setMessages((m) => [
        ...m,
        { kind: 'bot', text: response.text, links: response.links, engine: response.engine },
      ]);
      setOptions(response.followUps ?? ENTRY_TOPICS);
      setVoiceTranscript(response.text);
      setLiveAnnouncement(`Respuesta del asistente: ${response.text}`);

      if (forceSpeak || mode === 'voice' || autoSpeak) {
        speakResponse(response.text);
      }
    }, delay);
    timers.current.push(t);
  };

  const askTopic = (topicId: string, speakNow = false) => {
    const topic = TOPICS[topicId];
    if (!topic) return;
    void handleQuery(speakNow ? topic.voicePrompt : topic.label, speakNow);
  };

  const toggleListening = () => {
    if (listening) {
      stopListening();
      setVoiceTranscript('Micrófono detenido. Pulsa el orbe para hablar de nuevo.');
      setLiveAnnouncement('Dictado por voz detenido.');
      return;
    }

    const SpeechRec =
      typeof window !== 'undefined'
        ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
        : null;

    if (!SpeechRec) {
      const msg =
        'Este navegador no soporta reconocimiento de voz (usa Google Chrome o Microsoft Edge). Mientras tanto puedes usar los comandos rápidos.';
      setVoiceTranscript(msg);
      setLiveAnnouncement(msg);
      return;
    }

    stopSpeech();

    // Iniciar SpeechRecognition síncronamente dentro del clic del usuario (mejor compatibilidad Chrome/Edge)
    try {
      const rec = new SpeechRec();
      rec.lang = 'es-ES';
      rec.continuous = false;
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      recognitionRef.current = rec;
      let gotFinalResult = false;

      rec.onstart = () => {
        setListening(true);
        setVoiceTranscript('🎙️ Micrófono abierto: habla ahora (ej. «malla de Industrial», «horarios», «fotos»)...');
        setLiveAnnouncement('Micrófono activo. Di tu consulta ahora.');
      };

      rec.onresult = (e: any) => {
        let interim = '';
        let finalText = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const piece = e.results[i][0]?.transcript || '';
          if (e.results[i].isFinal) {
            finalText += piece;
          } else {
            interim += piece;
          }
        }
        if (interim) {
          setVoiceTranscript(`Escuchando: «${interim.trim()}»...`);
        }
        if (finalText.trim()) {
          gotFinalResult = true;
          setListening(false);
          void handleQuery(finalText.trim(), true);
        }
      };

      rec.onerror = (e: any) => {
        setListening(false);
        const code = e?.error || 'unknown';
        let errMsg = 'No se pudo capturar la voz. Inténtalo de nuevo o usa un comando rápido.';
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          errMsg = 'Permiso de micrófono bloqueado. Haz clic en el ícono junto a la URL y permite el micrófono.';
        } else if (code === 'audio-capture') {
          errMsg = 'No se detectó entrada de micrófono. Revisa que tu micrófono esté conectado y activo en Windows.';
        } else if (code === 'network') {
          errMsg =
            'El servicio de reconocimiento de voz del navegador fue bloqueado (en Brave viene desactivado por defecto; prueba en Chrome o Edge).';
        } else if (code === 'no-speech') {
          errMsg = 'No se escuchó voz durante la pausa. Pulsa el orbe y habla cerca del micrófono.';
        }
        setVoiceTranscript(errMsg);
        setLiveAnnouncement(errMsg);
      };

      rec.onend = () => {
        setListening(false);
        if (!gotFinalResult) {
          setVoiceTranscript((prev) =>
            prev.startsWith('🎙️') || prev.startsWith('Escuchando:')
              ? 'Escucha finalizada sin consulta completa. Pulsa el orbe para hablar de nuevo.'
              : prev
          );
        }
      };

      rec.start();
    } catch {
      setListening(false);
      const msg = 'No se pudo iniciar el micrófono. Recarga la página o verifica los permisos del navegador.';
      setVoiceTranscript(msg);
      setLiveAnnouncement(msg);
    }
  };

  const reset = () => {
    stopSpeech();
    stopListening();
    setMessages([GREETING]);
    setOptions(ENTRY_TOPICS);
    setTyping(false);
    setVoiceTranscript('Conversación reiniciada. Pulsa el orbe para hablar o elige un comando.');
    setLiveAnnouncement('Conversación reiniciada.');
  };

  const toggleOpen = () => {
    setNudge(false);
    setOpen((prev) => {
      const next = !prev;
      if (!next) {
        stopSpeech();
        stopListening();
        setLiveAnnouncement('Asistente cerrado.');
      } else {
        setLiveAnnouncement('Asistente accesible abierto.');
      }
      return next;
    });
  };

  const lastBotLinks = [...messages].reverse().find((m) => m.kind === 'bot' && m.links)?.links;

  return (
    <>
      {/* Región activa para lectores de pantalla (NVDA) */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {liveAnnouncement}
      </div>

      {/* Botón flotante activador */}
      <motion.button
        ref={fabRef}
        className="assistant-fab"
        onClick={toggleOpen}
        aria-label={open ? 'Cerrar asistente inteligente (Alt+A)' : 'Abrir asistente inteligente con IA (Alt+A o Alt+V para modo voz)'}
        aria-expanded={open}
        initial={false}
        whileHover={reduce ? undefined : { scale: 1.06 }}
        whileTap={reduce ? undefined : { scale: 0.94 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? 'close' : 'open'}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="assistant-fab__icon"
          >
            {open ? <X size={21} /> : <MessageCircle size={21} />}
          </motion.span>
        </AnimatePresence>

        {!open && <span className="assistant-fab__ping" aria-hidden="true" />}
      </motion.button>

      {/* Burbuja informativa inicial */}
      <AnimatePresence>
        {nudge && !open && (
          <motion.div
            className="assistant-nudge"
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          >
            <Sparkles size={14} aria-hidden="true" />
            <span>Asistente IA · Alt+A / Voz Alt+V</span>
            <button onClick={() => setNudge(false)} aria-label="Descartar aviso">
              <X size={13} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Panel del Asistente */}
      <AnimatePresence>
        {open && (
          <motion.div
            className={`assistant ${mode === 'voice' ? 'assistant--voice' : ''}`}
            role="dialog"
            aria-modal="false"
            aria-label="Asistente Inteligente Accesible de la Facultad de Ingenierías"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={
              reduce ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }
            }
          >
            <header className="assistant__head">
              <span className="assistant__avatar" aria-hidden="true">
                {mode === 'voice' ? <AudioLines size={18} /> : <Bot size={18} />}
              </span>
              <div className="assistant__id">
                <strong>Asistente IA Accesible</strong>
                <span className="assistant__status">
                  <i className="live-dot" /> {mode === 'voice' ? 'Modo Voz (Alt+V)' : 'Atajo: Alt+A'}
                </span>
              </div>

              {/* Botón alternar Modo Voz / Modo Chat */}
              <button
                type="button"
                className="assistant__mode-btn"
                onClick={() => {
                  const nextMode: Mode = mode === 'chat' ? 'voice' : 'chat';
                  setMode(nextMode);
                  setLiveAnnouncement(
                    nextMode === 'voice'
                      ? 'Cambiado a modo voz directa.'
                      : 'Cambiado a modo chat de texto.'
                  );
                }}
                aria-label={mode === 'chat' ? 'Cambiar a modo voz directa' : 'Cambiar a modo chat de texto'}
                title={mode === 'chat' ? 'Activar Modo Voz (Alt+V)' : 'Volver a Modo Chat'}
              >
                {mode === 'chat' ? <AudioLines size={14} /> : <MessageCircle size={14} />}
                <span>{mode === 'chat' ? 'Voz' : 'Chat'}</span>
              </button>

              {/* Silenciar / activar lectura hablada */}
              <button
                type="button"
                className="assistant__reset"
                onClick={() => {
                  if (speaking) stopSpeech();
                  setAutoSpeak((v) => !v);
                }}
                aria-label={autoSpeak ? 'Desactivar lectura por voz automática' : 'Activar lectura por voz automática'}
                aria-pressed={autoSpeak}
                title={autoSpeak ? 'Voz activada (clic para silenciar)' : 'Voz silenciada'}
              >
                {autoSpeak ? <Volume2 size={15} /> : <VolumeX size={15} />}
              </button>

              {messages.length > 1 && (
                <button
                  type="button"
                  className="assistant__reset"
                  onClick={reset}
                  aria-label="Reiniciar conversación"
                  title="Reiniciar conversación"
                >
                  <ArrowLeft size={15} />
                </button>
              )}

              <button
                type="button"
                className="assistant__reset"
                onClick={() => {
                  stopSpeech();
                  stopListening();
                  setOpen(false);
                }}
                aria-label="Cerrar asistente"
                title="Cerrar asistente (Escape)"
              >
                <X size={16} />
              </button>
            </header>

            {mode === 'voice' ? (
              /* ==================== MODO VOZ ESTILO CHATGPT VOICE ==================== */
              <div className="assistant-voice-stage">
                <button
                  ref={orbRef}
                  type="button"
                  className={`voice-orb-btn ${listening ? 'is-listening' : ''} ${speaking ? 'is-speaking' : ''}`}
                  onClick={toggleListening}
                  aria-label={
                    listening
                      ? 'Detener micrófono'
                      : 'Pulsar para hablar por micrófono con el asistente'
                  }
                >
                  <span className="voice-orb-core" aria-hidden="true" />
                </button>

                <p className="voice-state-label">
                  {listening
                    ? 'Escuchando tu voz ahora...'
                    : speaking
                      ? 'Respondiendo por voz...'
                      : 'Pulsa el orbe para hablar o elige un comando'}
                </p>

                <div className="voice-transcript-box" tabIndex={0} aria-label="Transcripción de la respuesta">
                  <p>{voiceTranscript}</p>
                  {lastBotLinks && lastBotLinks.length > 0 && (
                    <div className="voice-links">
                      {lastBotLinks.map((l) => {
                        const isExternal = /^https?:\/\//i.test(l.href);
                        return (
                          <a
                            key={l.href}
                            href={l.href}
                            className="voice-link-pill"
                            target={isExternal ? '_blank' : undefined}
                            rel={isExternal ? 'noopener noreferrer' : undefined}
                            onClick={() => {
                              stopSpeech();
                              stopListening();
                              setLiveAnnouncement(`Navegando a ${l.label}.`);
                              if (!isExternal && !l.href.startsWith('mailto:')) {
                                setOpen(false);
                              }
                            }}
                          >
                            {l.label}
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="voice-quick-grid" role="group" aria-label="Comandos hablados rápidos">
                  {VOICE_QUICK_TOPICS.map((id) => (
                    <button
                      key={id}
                      type="button"
                      className="voice-quick-btn"
                      onClick={() => askTopic(id, true)}
                    >
                      {TOPICS[id]?.label}
                    </button>
                  ))}
                </div>

                <div className="voice-controls-row">
                  <button
                    type="button"
                    className="voice-action-primary"
                    onClick={toggleListening}
                  >
                    {listening ? <MicOff size={15} /> : <Mic size={15} />}
                    <span>{listening ? 'Detener micrófono' : 'Hablar ahora'}</span>
                  </button>
                  {speaking && (
                    <button
                      type="button"
                      className="voice-action-stop"
                      onClick={stopSpeech}
                    >
                      <Square size={13} />
                      <span>Detener voz</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              /* ==================== MODO CHAT ACCESIBLE ==================== */
              <>
                <div className="assistant__body" ref={scrollRef} tabIndex={0} aria-label="Historial de mensajes">
                  {messages.map((m, i) => (
                    <motion.div
                      key={i}
                      className={`bubble bubble--${m.kind}`}
                      initial={reduce ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p>{m.text}</p>
                      {m.kind === 'bot' && m.links && (
                        <div className="bubble__links" role="group" aria-label="Enlaces sugeridos">
                          {m.links.map((l) => {
                            const isExternal = /^https?:\/\//i.test(l.href);
                            return (
                              <a
                                key={l.href}
                                href={l.href}
                                className="bubble__link"
                                target={isExternal ? '_blank' : undefined}
                                rel={isExternal ? 'noopener noreferrer' : undefined}
                                onClick={() => {
                                  stopSpeech();
                                  stopListening();
                                  setLiveAnnouncement(`Navegando a ${l.label}.`);
                                  if (!isExternal && !l.href.startsWith('mailto:')) {
                                    setOpen(false);
                                  }
                                }}
                              >
                                {l.label}
                              </a>
                            );
                          })}
                        </div>
                      )}
                    </motion.div>
                  ))}

                  {typing && (
                    <motion.div
                      className="bubble bubble--bot bubble--typing"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      aria-label="Procesando respuesta"
                    >
                      <span />
                      <span />
                      <span />
                    </motion.div>
                  )}
                </div>

                {options.length > 0 && (
                  <div className="assistant__options" role="group" aria-label="Preguntas frecuentes sugeridas">
                    <AnimatePresence mode="popLayout">
                      {options.map((id, i) => (
                        <motion.button
                          key={id}
                          type="button"
                          className="chip"
                          onClick={() => askTopic(id, false)}
                          initial={reduce ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ delay: reduce ? 0 : i * 0.04, duration: 0.2 }}
                        >
                          {TOPICS[id]?.label}
                        </motion.button>
                      ))}
                    </AnimatePresence>
                  </div>
                )}

                <form
                  className="assistant__input-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    void handleQuery(inputText, false);
                  }}
                >
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Escribe tu duda aquí..."
                    aria-label="Escribe tu consulta para el asistente"
                    className="assistant__input"
                  />
                  <button
                    type="button"
                    onClick={toggleListening}
                    aria-label={listening ? 'Detener dictado por voz' : 'Dictar consulta por voz'}
                    title={listening ? 'Detener dictado' : 'Dictar por voz'}
                    className={`assistant__mic-btn ${listening ? 'is-active' : ''}`}
                  >
                    {listening ? <MicOff size={15} /> : <Mic size={15} />}
                  </button>
                  <button
                    type="submit"
                    aria-label="Enviar pregunta"
                    className="assistant__send-btn"
                  >
                    <Send size={15} />
                  </button>
                </form>
              </>
            )}

            <footer className="assistant__foot">
              <p>
                Datos oficiales · Consultas anónimas (LOPDP).{' '}
                <a href="mailto:ingenierias@uti.edu.ec">Secretaría</a>.
              </p>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .assistant__mode-btn {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 4px 10px;
          min-height: 28px;
          border-radius: 9999px;
          border: 1px solid var(--border-strong, rgba(60,35,95,0.25));
          background: rgba(109, 40, 217, 0.1);
          color: var(--text-primary);
          font-size: 0.76rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 180ms ease;
        }
        .assistant__mode-btn:hover {
          background: #5b21b6;
          border-color: #5b21b6;
          color: #ffffff;
        }
        .assistant__input-form {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 0.75rem;
          border-top: 1px solid var(--border-color);
          background: var(--surface-card);
        }
        .assistant__input {
          flex: 1;
          padding: 0.45rem 0.75rem;
          border-radius: 9999px;
          border: 1px solid var(--border-strong, rgba(60,35,95,0.22));
          background: var(--bg-primary);
          color: var(--text-primary);
          font-size: 0.85rem;
          min-height: 34px;
        }
        .assistant__input:focus-visible {
          outline: 2px solid #9a3412;
          outline-offset: 1px;
        }
        .assistant__mic-btn,
        .assistant__send-btn {
          display: grid;
          place-items: center;
          width: 34px;
          height: 34px;
          border-radius: 9999px;
          cursor: pointer;
          flex-shrink: 0;
        }
        .assistant__mic-btn {
          background: var(--bg-tertiary, #efe3fb);
          color: var(--text-primary);
          border: 1px solid var(--border-strong, rgba(60,35,95,0.2));
        }
        .assistant__mic-btn.is-active {
          background: #b91c1c;
          color: #ffffff;
          border-color: #b91c1c;
        }
        .assistant__send-btn {
          background: #9a3412;
          color: #ffffff;
          border: none;
        }
        .assistant__send-btn:hover {
          background: #7c2d12;
        }

        /* Modo Voz estilo ChatGPT Voice */
        .assistant--voice {
          background: #0b1020 !important;
          color: #f8fafc !important;
          border-color: rgba(139, 92, 246, 0.5) !important;
        }
        .assistant--voice .assistant__head,
        .assistant--voice .assistant__foot {
          background: #11182d !important;
          border-color: rgba(148, 163, 184, 0.2) !important;
          color: #f8fafc !important;
        }
        .assistant--voice .assistant__id strong {
          color: #ffffff !important;
        }
        .assistant--voice .assistant__status {
          color: #cbd5e1 !important;
        }
        .assistant--voice .assistant__mode-btn {
          background: rgba(167, 139, 250, 0.2);
          color: #f5f3ff !important;
          border-color: rgba(196, 181, 253, 0.45);
        }
        .assistant--voice .assistant__reset {
          color: #e2e8f0 !important;
        }
        .assistant--voice .assistant__foot p,
        .assistant--voice .assistant__foot a {
          color: #cbd5e1 !important;
        }
        .assistant-voice-stage {
          padding: 0.72rem 0.9rem 0.62rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          flex: 1;
          overflow-y: auto;
          background: radial-gradient(circle at 50% 25%, #1e1b4b 0%, #090d16 80%);
        }
        .voice-orb-btn {
          width: 74px;
          height: 74px;
          border-radius: 50%;
          border: none;
          background: transparent;
          padding: 0;
          cursor: pointer;
          display: grid;
          place-items: center;
          flex-shrink: 0;
        }
        .voice-orb-btn:focus-visible {
          outline: 3px solid #38bdf8;
          outline-offset: 4px;
        }
        .voice-orb-core {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: radial-gradient(circle at 35% 30%, #f97316 0%, #8b5cf6 52%, #0ea5e9 100%);
          box-shadow: 0 0 32px rgba(139, 92, 246, 0.6), inset 0 0 18px rgba(255,255,255,0.35);
          transition: transform 240ms ease, box-shadow 240ms ease;
        }
        .voice-orb-btn.is-listening .voice-orb-core {
          background: radial-gradient(circle at 35% 30%, #fb7185 0%, #f97316 55%, #dc2626 100%);
          box-shadow: 0 0 42px rgba(249, 115, 22, 0.85);
          animation: voiceOrbPulse 1s ease-in-out infinite;
        }
        .voice-orb-btn.is-speaking .voice-orb-core {
          background: radial-gradient(circle at 35% 30%, #38bdf8 0%, #8b5cf6 55%, #22c55e 100%);
          box-shadow: 0 0 44px rgba(56, 189, 248, 0.85);
          animation: voiceOrbSpeak 0.6s ease-in-out infinite alternate;
        }
        @keyframes voiceOrbPulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.09); } }
        @keyframes voiceOrbSpeak { from { transform: scale(0.96); } to { transform: scale(1.08); } }

        .voice-state-label {
          margin: 0;
          font-size: 0.8rem;
          font-weight: 700;
          color: #7dd3fc !important;
          text-align: center;
        }
        .voice-transcript-box {
          width: 100%;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.18);
          border-radius: 12px;
          padding: 0.6rem 0.8rem;
          font-size: 0.81rem;
          line-height: 1.4;
          color: #f8fafc !important;
          max-height: 106px;
          overflow-y: auto;
        }
        .voice-transcript-box p { margin: 0; color: #f8fafc !important; }
        .voice-links {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 8px;
        }
        .voice-link-pill {
          display: inline-block;
          padding: 3px 10px;
          border-radius: 9999px;
          background: rgba(56, 189, 248, 0.2);
          border: 1px solid rgba(125, 211, 252, 0.45);
          color: #e0f2fe;
          font-size: 0.74rem;
          font-weight: 600;
          text-decoration: none;
        }
        .voice-quick-grid {
          width: 100%;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 5px;
        }
        .voice-quick-btn {
          padding: 5px 6px;
          min-height: 30px;
          border-radius: 9px;
          border: 1px solid rgba(196, 181, 253, 0.35);
          background: rgba(139, 92, 246, 0.22);
          color: #f5f3ff;
          font-size: 0.71rem;
          font-weight: 600;
          cursor: pointer;
          text-align: center;
          line-height: 1.15;
        }
        .voice-quick-btn:hover {
          background: #9a3412;
          border-color: #fb923c;
          color: #ffffff;
        }
        .voice-controls-row {
          display: flex;
          gap: 8px;
          justify-content: center;
          width: 100%;
        }
        .voice-action-primary {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 14px;
          min-height: 34px;
          border-radius: 9999px;
          border: none;
          background: linear-gradient(135deg, #c2410c, #6d28d9);
          color: #ffffff;
          font-size: 0.8rem;
          font-weight: 700;
          cursor: pointer;
        }
        .voice-action-stop {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 7px 12px;
          min-height: 34px;
          border-radius: 9999px;
          border: 1px solid rgba(255,255,255,0.35);
          background: transparent;
          color: #f1f5f9;
          font-size: 0.78rem;
          font-weight: 600;
          cursor: pointer;
        }
      `}</style>
    </>
  );
}
