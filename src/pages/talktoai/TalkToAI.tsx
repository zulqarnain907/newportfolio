import { useEffect, useRef, useState, useCallback } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Message {
  id: string;
  role: "user" | "ai";
  text: string;
}

type CallState = "idle" | "connecting" | "active" | "thinking" | "speaking";

// ─── Claude API ───────────────────────────────────────────────────────────────
const API_KEY = "YOUR_ANTHROPIC_API_KEY"; // 🔑 Replace with your key

const askClaude = async (
  history: { role: "user" | "assistant"; content: string }[],
  userMessage: string
): Promise<string> => {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": API_KEY,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system:
        "You are a helpful, friendly, and concise AI assistant. " +
        "The user is talking to you via voice, so respond naturally and conversationally. " +
        "Keep answers clear and avoid using markdown, bullet points, or special formatting " +
        "since your response will be read aloud. Be warm, direct, and genuinely helpful.",
      messages: [...history, { role: "user", content: userMessage }],
    }),
  });

  if (!res.ok) throw new Error(`API error ${res.status}`);
  const data = await res.json();
  return (
    data?.content?.find((b: { type: string }) => b.type === "text")?.text ??
    "Sorry, I could not generate a response."
  );
};

// ─── TTS ──────────────────────────────────────────────────────────────────────
const speak = (text: string, onEnd?: () => void) => {
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = 1.05;
  utter.pitch = 1;
  utter.volume = 1;
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(
    (v) =>
      v.lang.startsWith("en") &&
      (v.name.includes("Google") ||
        v.name.includes("Samantha") ||
        v.name.includes("Daniel") ||
        v.name.includes("Karen"))
  );
  if (preferred) utter.voice = preferred;
  if (onEnd) utter.onend = onEnd;
  window.speechSynthesis.speak(utter);
};

// ─── Orb (animated AI visual) ────────────────────────────────────────────────
const AIOrb = ({ state }: { state: CallState }) => {
  const isSpeaking = state === "speaking";
  const isThinking = state === "thinking";
  const isActive = state === "active";

  return (
    <div className="relative flex items-center justify-center w-36 h-36">
      {/* Outer glow rings */}
      <div
        className={`absolute inset-0 rounded-full transition-all duration-700 ${
          isSpeaking
            ? "bg-violet-500/10 scale-110 animate-ping"
            : isThinking
            ? "bg-sky-500/10 scale-105"
            : isActive
            ? "bg-emerald-500/5"
            : "bg-white/5"
        }`}
      />
      <div
        className={`absolute inset-2 rounded-full transition-all duration-500 ${
          isSpeaking
            ? "bg-violet-400/15 scale-105"
            : isThinking
            ? "bg-sky-400/15 animate-pulse"
            : "bg-white/5"
        }`}
      />

      {/* Core orb */}
      <div
        className={`relative w-24 h-24 rounded-full flex items-center justify-center
          transition-all duration-500 shadow-2xl
          ${
            isSpeaking
              ? "bg-gradient-to-br from-violet-500 via-purple-600 to-fuchsia-600 shadow-violet-500/50 scale-105"
              : isThinking
              ? "bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 shadow-sky-500/40 animate-pulse"
              : isActive
              ? "bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-600 shadow-emerald-500/30"
              : "bg-gradient-to-br from-slate-600 via-slate-700 to-slate-800 shadow-slate-900/50"
          }`}
      >
        {/* Icon inside orb */}
        {isThinking ? (
          <svg
            className="w-8 h-8 text-white animate-spin"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
          </svg>
        ) : isSpeaking ? (
          /* Sound wave bars */
          <div className="flex items-end gap-0.5 h-8">
            {[0.4, 0.7, 1, 0.7, 0.4].map((h, i) => (
              <div
                key={i}
                className="w-1.5 bg-white rounded-full"
                style={{
                  height: `${h * 100}%`,
                  animation: `waveBar 0.6s ease-in-out ${i * 0.1}s infinite alternate`,
                }}
              />
            ))}
          </div>
        ) : (
          <svg
            className="w-9 h-9 text-white/80"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" />
            <circle cx="12" cy="12" r="3" fill="white" opacity="0.9" />
          </svg>
        )}
      </div>

      {/* Speaking equalizer arcs */}
      {isSpeaking && (
        <>
          {[1, 2, 3].map((ring) => (
            <div
              key={ring}
              className="absolute rounded-full border border-violet-400/30"
              style={{
                width: `${96 + ring * 20}px`,
                height: `${96 + ring * 20}px`,
                animation: `ripple 1.5s ease-out ${ring * 0.3}s infinite`,
              }}
            />
          ))}
        </>
      )}

      <style>{`
        @keyframes waveBar {
          from { transform: scaleY(0.4); }
          to   { transform: scaleY(1); }
        }
        @keyframes ripple {
          0%   { opacity: 0.5; transform: scale(1); }
          100% { opacity: 0;   transform: scale(1.4); }
        }
      `}</style>
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
export const TalkToAI = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const historyRef = useRef<{ role: "user" | "assistant"; content: string }[]>(
    []
  );

  const [callState, setCallState] = useState<CallState>("idle");
  const [messages, setMessages] = useState<Message[]>([]);
  const [transcript, setTranscript] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [duration, setDuration] = useState(0);

  // Timer
  useEffect(() => {
    if (callState === "idle") { setDuration(0); return; }
    const t = setInterval(() => setDuration((d) => d + 1), 1000);
    return () => clearInterval(t);
  }, [callState]);

  const formatTime = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, transcript]);

  const addMessage = (role: "user" | "ai", text: string) =>
    setMessages((prev) => [...prev, { id: crypto.randomUUID(), role, text }]);

  // ── Camera ──────────────────────────────────────────────────────────────────
  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false,
      });
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch {
      setError("Camera unavailable — audio only mode.");
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (videoRef.current?.srcObject) {
      (videoRef.current.srcObject as MediaStream)
        .getTracks()
        .forEach((t) => t.stop());
      videoRef.current.srcObject = null;
    }
  }, []);

  // ── Speech recognition ──────────────────────────────────────────────────────
  const startListening = useCallback(() => {
    const SR =
      window.SpeechRecognition ||
      (
        window as unknown as {
          webkitSpeechRecognition: typeof window.SpeechRecognition;
        }
      ).webkitSpeechRecognition;

    if (!SR) {
      setError("Speech recognition not supported in this browser.");
      return;
    }

    const rec = new SR();
    rec.lang = "en-US";
    rec.interimResults = true;
    rec.continuous = false;
    recognitionRef.current = rec;

    rec.onstart = () => setIsListening(true);
    rec.onend = () => setIsListening(false);

    rec.onresult = async (e: SpeechRecognitionEvent) => {
      const interim = Array.from(e.results)
        .map((r) => r[0].transcript)
        .join("");
      setTranscript(interim);

      if (e.results[e.results.length - 1].isFinal) {
        const final = interim.trim();
        if (!final) return;
        setTranscript("");
        addMessage("user", final);
        setCallState("thinking");

        try {
          const reply = await askClaude(historyRef.current, final);
          historyRef.current = [
            ...historyRef.current,
            { role: "user", content: final },
            { role: "assistant", content: reply },
          ];
          addMessage("ai", reply);
          setCallState("speaking");
          speak(reply, () => {
            setCallState("active");
            startListening();
          });
        } catch (err) {
          const msg = "I had trouble connecting. Please try again.";
          addMessage("ai", msg);
          speak(msg, () => setCallState("active"));
        }
      }
    };

    rec.onerror = () => {
      setIsListening(false);
      if (callState !== "idle") setCallState("active");
    };

    rec.start();
  }, [callState]);

  // ── Start / End ─────────────────────────────────────────────────────────────
  const handleStart = useCallback(async () => {
    setError(null);
    setMessages([]);
    historyRef.current = [];
    setCallState("connecting");
    await startCamera();
    setCallState("active");
    const greeting = "Hey! I'm your AI assistant. Feel free to ask me anything at all — I'm here to help!";
    addMessage("ai", greeting);
    speak(greeting, () => startListening());
  }, [startCamera, startListening]);

  const handleEnd = useCallback(() => {
    window.speechSynthesis.cancel();
    recognitionRef.current?.stop();
    stopCamera();
    setCallState("idle");
    setTranscript("");
    setIsListening(false);
  }, [stopCamera]);

  const handleMicToggle = useCallback(() => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else if (callState === "active") {
      startListening();
    }
  }, [isListening, callState, startListening]);

  useEffect(() => () => handleEnd(), [handleEnd]);

  const isCallActive = callState !== "idle" && callState !== "connecting";

  // ─── State label ─────────────────────────────────────────────────────────────
  const stateLabel = () => {
    if (callState === "idle") return null;
    if (callState === "connecting") return "Connecting…";
    if (callState === "thinking") return "AI is thinking…";
    if (callState === "speaking") return "AI is speaking…";
    if (isListening) return "Listening — speak now";
    return "Tap mic to speak";
  };

  return (
    <div className="min-h-screen bg-[#080810] flex mt-20 items-center justify-center p-4 font-sans">
      <div className="w-full max-w-2xl flex flex-col gap-4">

        {/* ── Top bar ── */}
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <div
              className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                callState === "idle"
                  ? "bg-slate-600"
                  : callState === "connecting"
                  ? "bg-amber-400 animate-pulse"
                  : "bg-emerald-400"
              }`}
            />
            <span className="text-xs text-slate-500 font-mono tracking-widest uppercase">
              {callState === "idle" ? "offline" : callState === "connecting" ? "connecting" : "live"}
            </span>
          </div>
          {callState !== "idle" && (
            <span className="text-xs text-slate-600 font-mono">{formatTime(duration)}</span>
          )}
        </div>

        {/* ── Main card ── */}
        <div className="bg-[#0e0e1c] border border-white/5 rounded-3xl overflow-hidden shadow-2xl">

          {/* Video + AI row */}
          <div className="flex gap-0">
            {/* User video */}
            <div className="relative flex-1 aspect-video bg-[#080810]">
              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                className="w-full h-full object-cover scale-x-[-1]"
              />
              {/* Overlay when idle */}
              {callState === "idle" && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#080810]">
                  <div className="w-14 h-14 rounded-full bg-slate-800/80 flex items-center justify-center">
                    <svg className="w-6 h-6 text-slate-500" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                    </svg>
                  </div>
                  <span className="text-slate-600 text-xs">Your camera</span>
                </div>
              )}
              {/* Name chip */}
              <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full flex items-center gap-1.5">
                {isListening && (
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                )}
                You
              </div>
            </div>

            {/* Divider */}
            <div className="w-px bg-white/5" />

            {/* AI panel */}
            <div className="relative flex-1 aspect-video bg-gradient-to-br from-[#0a0a18] to-[#0d0d20] flex flex-col items-center justify-center gap-3">
              {/* Subtle grid bg */}
              <div
                className="absolute inset-0 opacity-5"
                style={{
                  backgroundImage:
                    "linear-gradient(#ffffff22 1px,transparent 1px),linear-gradient(90deg,#ffffff22 1px,transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />
              <AIOrb state={callState} />
              <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full">
                AI Assistant
              </div>
            </div>
          </div>

          {/* ── Chat area ── */}
          <div className="h-56 overflow-y-auto px-4 py-3 flex flex-col gap-2 scroll-smooth"
            style={{ scrollbarWidth: "thin", scrollbarColor: "#1e1e3a transparent" }}>
            {messages.length === 0 && callState === "idle" && (
              <div className="flex-1 flex items-center justify-center">
                <p className="text-slate-600 text-sm text-center leading-relaxed">
                  Start a call and ask anything —<br />
                  coding, science, math, creative writing, life advice…
                </p>
              </div>
            )}

            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-2.5 ${m.role === "user" ? "flex-row-reverse" : "flex-row"}`}
              >
                {/* Avatar dot */}
                <div
                  className={`w-6 h-6 mt-0.5 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold
                    ${m.role === "ai"
                      ? "bg-gradient-to-br from-violet-500 to-purple-700 text-white"
                      : "bg-slate-700 text-slate-300"
                    }`}
                >
                  {m.role === "ai" ? "AI" : "U"}
                </div>
                <div
                  className={`max-w-[78%] px-3.5 py-2 rounded-2xl text-sm leading-relaxed
                    ${m.role === "ai"
                      ? "bg-white/5 text-slate-200 rounded-tl-sm"
                      : "bg-violet-600/20 text-violet-100 rounded-tr-sm border border-violet-500/20"
                    }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {/* Live transcript */}
            {transcript && (
              <div className="flex gap-2.5 flex-row-reverse">
                <div className="w-6 h-6 rounded-full bg-slate-700 flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-slate-300">
                  U
                </div>
                <div className="max-w-[78%] px-3.5 py-2 rounded-2xl rounded-tr-sm text-sm bg-violet-600/10 text-violet-300/70 border border-violet-500/10 italic">
                  {transcript}
                </div>
              </div>
            )}

            {/* Thinking indicator */}
            {callState === "thinking" && (
              <div className="flex gap-2.5">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-white">
                  AI
                </div>
                <div className="px-3.5 py-3 rounded-2xl rounded-tl-sm bg-white/5 flex items-center gap-1">
                  {[0, 0.2, 0.4].map((d, i) => (
                    <div
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce"
                      style={{ animationDelay: `${d}s` }}
                    />
                  ))}
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* ── Error ── */}
          {error && (
            <div className="mx-4 mb-2 px-3 py-2 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs flex items-center gap-2">
              <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
              </svg>
              {error}
            </div>
          )}

          {/* ── Controls ── */}
          <div className="border-t border-white/5 px-5 py-4 flex items-center justify-between gap-3">
            {/* Status */}
            <div className="flex-1 min-w-0">
              {stateLabel() && (
                <p className={`text-xs truncate font-mono ${
                  callState === "thinking" ? "text-sky-400" :
                  callState === "speaking" ? "text-violet-400" :
                  isListening ? "text-red-400" : "text-slate-500"
                }`}>
                  {stateLabel()}
                </p>
              )}
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-2.5">
              {isCallActive && (
                <>
                  {/* Mic toggle */}
                  <button
                    onClick={handleMicToggle}
                    disabled={callState === "thinking" || callState === "speaking"}
                    className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200
                      disabled:opacity-30 disabled:cursor-not-allowed
                      ${isListening
                        ? "bg-red-500/20 border border-red-500/40 text-red-400 scale-110 ring-2 ring-red-500/20"
                        : "bg-white/5 border border-white/10 text-slate-400 hover:bg-white/10 hover:text-white"
                      }`}
                  >
                    {isListening ? (
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <rect x="9" y="4" width="6" height="12" rx="3"/>
                        <path d="M5 10a7 7 0 0014 0" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round"/>
                        <line x1="12" y1="19" x2="12" y2="22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                    ) : (
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="1" y1="1" x2="23" y2="23"/>
                        <path d="M9 9v3a3 3 0 005.12 2.12M15 9.34V4a3 3 0 00-5.94-.6"/>
                        <path d="M17 16.95A7 7 0 015 10v-1"/>
                        <line x1="12" y1="19" x2="12" y2="22" strokeLinecap="round"/>
                      </svg>
                    )}
                  </button>

                  {/* Speak button — big CTA */}
                  {!isListening && callState === "active" && (
                    <button
                      onClick={startListening}
                      className="flex items-center gap-2 px-5 h-11 rounded-full bg-gradient-to-r from-violet-600 to-purple-700
                        text-white text-sm font-semibold shadow-lg shadow-violet-900/40
                        hover:from-violet-500 hover:to-purple-600 transition-all duration-200 hover:scale-105 active:scale-95"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <rect x="9" y="4" width="6" height="12" rx="3"/>
                        <path d="M5 10a7 7 0 0014 0" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round"/>
                        <line x1="12" y1="19" x2="12" y2="22" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                      Speak
                    </button>
                  )}
                </>
              )}

              {/* Start / End */}
              {callState === "idle" ? (
                <button
                  onClick={handleStart}
                  className="flex items-center gap-2 px-6 h-11 rounded-full
                    bg-gradient-to-r from-emerald-500 to-teal-600
                    text-white text-sm font-semibold shadow-lg shadow-emerald-900/40
                    hover:from-emerald-400 hover:to-teal-500 transition-all duration-200 hover:scale-105 active:scale-95"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.27-.27.67-.36 1-.2 1.1.4 2.3.6 3.6.6.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.29 21 3 13.71 3 4.5c0-.55.45-1 1-1H8c.55 0 1 .45 1 1 0 1.3.2 2.5.6 3.6.1.33.02.73-.2 1L6.6 10.8z"/>
                  </svg>
                  Start Call
                </button>
              ) : (
                <button
                  onClick={handleEnd}
                  className="flex items-center gap-2 px-5 h-11 rounded-full
                    bg-red-500/15 border border-red-500/30 text-red-400 text-sm font-semibold
                    hover:bg-red-500/25 hover:border-red-500/50 transition-all duration-200 hover:scale-105 active:scale-95"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.27-.27.67-.36 1-.2 1.1.4 2.3.6 3.6.6.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.29 21 3 13.71 3 4.5c0-.55.45-1 1-1H8c.55 0 1 .45 1 1 0 1.3.2 2.5.6 3.6.1.33.02.73-.2 1L6.6 10.8z" transform="rotate(135 12 12)"/>
                  </svg>
                  End
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ── Hint ── */}
        {callState === "idle" && (
          <p className="text-center text-slate-700 text-xs">
            Ask anything — coding, science, math, creative writing, and more
          </p>
        )}
      </div>
    </div>
  );
};