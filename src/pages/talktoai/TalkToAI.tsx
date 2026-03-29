import { useEffect, useRef, useState, useCallback } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Message {
  id: string;
  role: "user" | "ai";
  text: string;
  timestamp: Date;
  lang?: string;
}
// ─── Web Speech API Types ─────────────────────────────────────────────────────
interface SpeechRecognitionResult {
  readonly isFinal: boolean;
  readonly length: number;
  item(index: number): SpeechRecognitionAlternative;
  [index: number]: SpeechRecognitionAlternative;
}

interface SpeechRecognitionAlternative {
  readonly transcript: string;
  readonly confidence: number;
}

interface SpeechRecognitionResultList {
  readonly length: number;
  item(index: number): SpeechRecognitionResult;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionEvent extends Event {
  readonly results: SpeechRecognitionResultList;
  readonly resultIndex: number;
}

interface SpeechRecognitionErrorEvent extends Event {
  readonly error: string;
  readonly message: string;
}

interface SpeechRecognition extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onstart: ((this: SpeechRecognition, ev: Event) => void) | null;
  onend: ((this: SpeechRecognition, ev: Event) => void) | null;
  onresult: ((this: SpeechRecognition, ev: SpeechRecognitionEvent) => void) | null;
  onerror: ((this: SpeechRecognition, ev: SpeechRecognitionErrorEvent) => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

declare var SpeechRecognition: {
  new(): SpeechRecognition;
};

type CallState = "idle" | "connecting" | "active" | "thinking" | "speaking";

// ─── Language detection ───────────────────────────────────────────────────────
const detectLang = (text: string): "hi-IN" | "ur-PK" | "en-US" => {
  const urduChars = /[\u0600-\u06FF]/;
  const devanagari = /[\u0900-\u097F]/;
  if (urduChars.test(text)) return "ur-PK";
  if (devanagari.test(text)) return "hi-IN";
  // Hinglish keywords
  const hinglishWords = /\b(kya|hai|hain|main|mujhe|aap|tum|yeh|woh|kaise|kyun|kab|kahan|theek|accha|nahi|haan|bhi|aur|lekin|par|agar|toh|bohot|bahut|sirf|abhi|matlab|samajh|bolo|batao|suno|dekho|chalte|karo|karna|karein|dono|sab|log|dil|pyar|zindagi|duniya)\b/i;
  if (hinglishWords.test(text)) return "hi-IN";
  return "en-US";
};

// ─── Natural TTS — picks best voice for language ──────────────────────────────
const speakText = (
  text: string,
  lang: "hi-IN" | "ur-PK" | "en-US",
  onEnd?: () => void,
  onStart?: () => void
): SpeechSynthesisUtterance => {
  window.speechSynthesis.cancel();

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = lang;
  utter.rate = lang === "en-US" ? 1.05 : 0.95; // Hindi/Urdu thoda slow sounds natural
  utter.pitch = 1.05;
  utter.volume = 1;

  const assignVoiceAndSpeak = () => {
    const voices = window.speechSynthesis.getVoices();

    // Best voice priority list per language
    const voicePrefs: Record<string, string[]> = {
      "hi-IN": ["Google हिन्दी", "Microsoft Swara", "Lekha", "hi-IN", "hi_IN"],
      "ur-PK": ["Microsoft Urdu", "ur-PK", "ur_PK"],
      "en-US": ["Google US English", "Samantha", "Microsoft Aria", "Microsoft David", "Daniel", "Karen"],
    };

    const prefs = voicePrefs[lang] ?? voicePrefs["en-US"];
    let chosen = voices.find((v) =>
      prefs.some((p) => v.name.includes(p) || v.lang === p)
    );

    // Fallback: any voice matching language prefix
    if (!chosen) {
      chosen = voices.find((v) => v.lang.startsWith(lang.split("-")[0]));
    }

    if (chosen) utter.voice = chosen;
    if (onEnd) utter.onend = onEnd;
    if (onStart) utter.onstart = onStart;
    window.speechSynthesis.speak(utter);
  };

  if (window.speechSynthesis.getVoices().length > 0) {
    assignVoiceAndSpeak();
  } else {
    window.speechSynthesis.onvoiceschanged = assignVoiceAndSpeak;
  }

  return utter;
};

// ─── Claude API ───────────────────────────────────────────────────────────────
const askClaude = async (
  history: { role: "user" | "assistant"; content: string }[],
  userMessage: string
): Promise<string> => {
  const res = await fetch("https://portfoliobackend-production-e15e.up.railway.app/api/claude/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system:
        "You are a helpful, warm, and natural AI voice assistant. " +
        "CRITICAL LANGUAGE RULE: Always reply in the EXACT same language the user used. " +
        "If user writes in Hindi (Devanagari or Hinglish Roman), reply in Hindi. " +
        "If user writes in Urdu, reply in Urdu. " +
        "If user writes in English, reply in English. " +
        "If user mixes languages (Hinglish), match their mix naturally. " +
        "Keep responses conversational, warm, and concise — they will be read aloud. " +
        "Never use markdown, bullet points, or special characters. " +
        "Sound like a helpful friend, not a formal assistant.",
      messages: [...history, { role: "user", content: userMessage }],
    }),
  });

  if (!res.ok) throw new Error(`API error ${res.status}`);
  const data = await res.json();
  return (
    data?.data?.content?.find((b: { type: string }) => b.type === "text")?.text ??
    "Sorry, I could not generate a response."
  );
};

// ─── AIOrb ────────────────────────────────────────────────────────────────────
const AIOrb = ({ state }: { state: CallState }) => {
  const isSpeaking = state === "speaking";
  const isThinking = state === "thinking";
  const isActive = state === "active";
  const isConnecting = state === "connecting";

  return (
    <div className="relative flex items-center justify-center w-40 h-40">
      <div
        className="absolute inset-0 rounded-full transition-all duration-1000"
        style={{
          background: isSpeaking
            ? "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)"
            : isThinking
            ? "radial-gradient(circle, rgba(56,189,248,0.12) 0%, transparent 70%)"
            : isActive
            ? "radial-gradient(circle, rgba(52,211,153,0.08) 0%, transparent 70%)"
            : "transparent",
          animation: isSpeaking ? "ambientPulse 2s ease-in-out infinite" : "none",
        }}
      />

      {isSpeaking && [1, 2, 3].map((ring) => (
        <div
          key={ring}
          className="absolute rounded-full"
          style={{
            width: `${100 + ring * 22}px`,
            height: `${100 + ring * 22}px`,
            border: "1px solid rgba(139,92,246,0.25)",
            animation: `rippleOut 2s ease-out ${ring * 0.4}s infinite`,
          }}
        />
      ))}

      {isThinking && (
        <div
          className="absolute rounded-full"
          style={{
            width: "116px", height: "116px",
            border: "1.5px solid transparent",
            borderTopColor: "rgba(56,189,248,0.8)",
            borderRightColor: "rgba(56,189,248,0.3)",
            animation: "spin 1s linear infinite",
          }}
        />
      )}

      <div
        className="relative w-24 h-24 rounded-full flex items-center justify-center transition-all duration-700"
        style={{
          background: isSpeaking
            ? "linear-gradient(135deg, #7c3aed, #a855f7, #ec4899)"
            : isThinking
            ? "linear-gradient(135deg, #0ea5e9, #6366f1)"
            : isActive
            ? "linear-gradient(135deg, #10b981, #06b6d4)"
            : isConnecting
            ? "linear-gradient(135deg, #f59e0b, #f97316)"
            : "linear-gradient(135deg, #1e293b, #334155)",
          boxShadow: isSpeaking
            ? "0 0 40px rgba(139,92,246,0.5), 0 0 80px rgba(139,92,246,0.2)"
            : isThinking
            ? "0 0 30px rgba(56,189,248,0.4)"
            : isActive
            ? "0 0 25px rgba(16,185,129,0.35)"
            : "0 4px 24px rgba(0,0,0,0.5)",
          transform: isSpeaking ? "scale(1.06)" : isThinking ? "scale(1.02)" : "scale(1)",
          animation: isThinking ? "softPulse 1.5s ease-in-out infinite" : "none",
        }}
      >
        {isThinking ? (
          <div className="flex gap-1 items-end h-5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="w-1 rounded-full bg-white/90"
                style={{ height: "100%", animation: `thinkBar 1s ease-in-out ${i * 0.2}s infinite alternate`, transformOrigin: "bottom" }}
              />
            ))}
          </div>
        ) : isSpeaking ? (
          <div className="flex items-end gap-0.5 h-7">
            {[0.3, 0.6, 1, 0.8, 0.5, 0.9, 0.4].map((h, i) => (
              <div key={i} className="w-1 bg-white rounded-full"
                style={{ height: `${h * 100}%`, animation: `waveBar 0.5s ease-in-out ${i * 0.07}s infinite alternate` }}
              />
            ))}
          </div>
        ) : isConnecting ? (
          <div className="w-8 h-8 rounded-full border-2 border-white/30 border-t-white"
            style={{ animation: "spin 0.8s linear infinite" }}
          />
        ) : (
          <svg className="w-8 h-8 text-white/60" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2a5 5 0 110 10A5 5 0 0112 2zm0 12c5.33 0 8 2.67 8 4v2H4v-2c0-1.33 2.67-4 8-4z" />
          </svg>
        )}
      </div>

      <style>{`
        @keyframes waveBar { from { transform: scaleY(0.3); } to { transform: scaleY(1); } }
        @keyframes thinkBar { from { transform: scaleY(0.2); } to { transform: scaleY(1); } }
        @keyframes rippleOut { 0% { opacity: 0.6; transform: scale(0.95); } 100% { opacity: 0; transform: scale(1.3); } }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes softPulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.85; } }
        @keyframes ambientPulse { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.1); opacity: 0.7; } }
        @keyframes fadeSlideIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
};

// ─── Message Bubble ───────────────────────────────────────────────────────────
const MessageBubble = ({ message }: { message: Message }) => {
  const isAI = message.role === "ai";
  const time = message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <div className={`flex gap-2.5 ${isAI ? "flex-row" : "flex-row-reverse"}`}
      style={{ animation: "fadeSlideIn 0.25s ease-out" }}>
      <div className="w-7 h-7 mt-0.5 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold"
        style={{
          background: isAI ? "linear-gradient(135deg, #7c3aed, #a855f7)" : "linear-gradient(135deg, #1e293b, #334155)",
          border: isAI ? "1px solid rgba(139,92,246,0.4)" : "1px solid rgba(255,255,255,0.08)",
          color: "white",
          boxShadow: isAI ? "0 2px 8px rgba(139,92,246,0.3)" : "none",
        }}>
        {isAI ? "AI" : "U"}
      </div>
      <div className="flex flex-col gap-1 max-w-[76%]">
        <div className="px-4 py-2.5 text-sm leading-relaxed"
          style={{
            background: isAI ? "rgba(139,92,246,0.08)" : "rgba(255,255,255,0.05)",
            border: isAI ? "1px solid rgba(139,92,246,0.2)" : "1px solid rgba(255,255,255,0.08)",
            borderRadius: isAI ? "4px 16px 16px 16px" : "16px 4px 16px 16px",
            color: isAI ? "#c4b5fd" : "#e2e8f0",
          }}>
          {message.text}
        </div>
        <span className="text-[10px] px-1"
          style={{ color: "rgba(148,163,184,0.4)", textAlign: isAI ? "left" : "right" }}>
          {time}
        </span>
      </div>
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
export const TalkToAI = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const historyRef = useRef<{ role: "user" | "assistant"; content: string }[]>([]);
  const currentLangRef = useRef<"hi-IN" | "ur-PK" | "en-US">("en-US");
  // Track if AI was interrupted mid-speech
  const wasInterruptedRef = useRef(false);

  const [callState, setCallState] = useState<CallState>("idle");
  const [messages, setMessages] = useState<Message[]>([]);
  const [transcript, setTranscript] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [duration, setDuration] = useState(0);
  const [videoEnabled, setVideoEnabled] = useState(true);
  const [currentLang, setCurrentLang] = useState<"hi-IN" | "ur-PK" | "en-US">("en-US");

  useEffect(() => {
    if (callState === "idle") { setDuration(0); return; }
    const t = setInterval(() => setDuration((d) => d + 1), 1000);
    return () => clearInterval(t);
  }, [callState]);

  const formatTime = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, transcript]);

  const addMessage = (role: "user" | "ai", text: string, lang?: string) =>
    setMessages((prev) => [...prev, { id: crypto.randomUUID(), role, text, timestamp: new Date(), lang }]);

  // ── Camera ──────────────────────────────────────────────────────────────────
  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      if (videoRef.current) videoRef.current.srcObject = stream;
      setVideoEnabled(true);
    } catch {
      setError("Camera unavailable — audio only mode.");
      setVideoEnabled(false);
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (videoRef.current?.srcObject) {
      (videoRef.current.srcObject as MediaStream).getTracks().forEach((t) => t.stop());
      videoRef.current.srcObject = null;
    }
  }, []);

  // ── Interrupt AI and start listening ────────────────────────────────────────
  const interruptAndListen = useCallback(() => {
    wasInterruptedRef.current = true;
    window.speechSynthesis.cancel();
    setCallState("active");
  }, []);

  // ── Speech Recognition ──────────────────────────────────────────────────────
  const startListening = useCallback(() => {
    // If AI is speaking, interrupt her first
    if (callState === "speaking") {
      interruptAndListen();
    }

   const SR =
  (window as any).SpeechRecognition ||
  (window as any).webkitSpeechRecognition;
    if (!SR) {
      setError("Speech recognition not supported. Please use Chrome or Edge.");
      return;
    }

    // Stop existing recognition session
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch {}
    }

    const rec = new SR();
    // Use multilingual — Chrome supports multiple langs via comma but
    // practically we set hi-IN which also picks up English and Urdu well
    rec.lang = "hi-IN";
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    recognitionRef.current = rec;

    rec.onstart = () => setIsListening(true);
    rec.onend = () => setIsListening(false);

    rec.onresult = async (e: SpeechRecognitionEvent) => {
      const interim = Array.from(e.results).map((r) => r[0].transcript).join("");
      setTranscript(interim);

      if (e.results[e.results.length - 1].isFinal) {
        const final = interim.trim();
        if (!final) return;

        // Detect language from what user actually said
        const detectedLang = detectLang(final);
        currentLangRef.current = detectedLang;
        setCurrentLang(detectedLang);

        setTranscript("");
        addMessage("user", final, detectedLang);
        setCallState("thinking");
        wasInterruptedRef.current = false;

        try {
          const reply = await askClaude(historyRef.current, final);
          historyRef.current = [
            ...historyRef.current,
            { role: "user", content: final },
            { role: "assistant", content: reply },
          ];
          addMessage("ai", reply, detectedLang);
          setCallState("speaking");

          speakText(
            reply,
            detectedLang,
            () => {
              // Only auto-listen if user didn't interrupt
              if (!wasInterruptedRef.current) {
                setCallState("active");
                // Small delay before auto-listening — feels more natural
                setTimeout(() => startListening(), 400);
              }
            },
            undefined
          );
        } catch {
          const errorMsg =
            detectedLang === "hi-IN"
              ? "Maafi chahta hoon, server se connection mein problem aayi. Dobara try karein."
              : detectedLang === "ur-PK"
              ? "Maafi chahta hoon, server se connection mein masla aaya. Dobara koshish karein."
              : "Sorry, I had trouble connecting. Please try again.";
          addMessage("ai", errorMsg, detectedLang);
          speakText(errorMsg, detectedLang, () => setCallState("active"));
        }
      }
    };

    // ✅
rec.onerror = (e: { error: string }) => {
  setIsListening(false);
  if (e.error !== "no-speech" && e.error !== "aborted") {
    setError(`Mic error: ${e.error}`);
  }
  if (callState !== "idle") setCallState("active");
};

    try {
      rec.start();
    } catch {
      // Already started — ignore
    }
  }, [callState, interruptAndListen]);

  // ── Start / End ─────────────────────────────────────────────────────────────
  const handleStart = useCallback(async () => {
    setError(null);
    setMessages([]);
    historyRef.current = [];
    wasInterruptedRef.current = false;
    setCallState("connecting");
    await startCamera();
    setCallState("active");

    const greeting = "Namaste! Main aapka AI assistant hoon. Aap Hindi, Urdu, ya English mein baat kar sakte hain — main samajh lunga!";
    addMessage("ai", greeting, "hi-IN");
    speakText(greeting, "hi-IN", () => {
      setCallState("active");
      setTimeout(() => startListening(), 300);
    });
  }, [startCamera, startListening]);

  const handleEnd = useCallback(() => {
    window.speechSynthesis.cancel();
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch {}
    }
    stopCamera();
    setCallState("idle");
    setTranscript("");
    setIsListening(false);
    wasInterruptedRef.current = false;
  }, [stopCamera]);

  // Mic toggle — if AI speaking, interrupt; if listening, mute; if active, start
  const handleMicToggle = useCallback(() => {
    if (callState === "speaking") {
      interruptAndListen();
      setTimeout(() => startListening(), 200);
    } else if (isListening) {
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch {}
      }
    } else if (callState === "active") {
      startListening();
    }
  }, [isListening, callState, startListening, interruptAndListen]);

  // Speak button — works even when AI is speaking (interrupts her)
  const handleSpeakButton = useCallback(() => {
    if (callState === "speaking") {
      interruptAndListen();
      setTimeout(() => startListening(), 200);
    } else if (callState === "active" && !isListening) {
      startListening();
    }
  }, [callState, isListening, startListening, interruptAndListen]);

  useEffect(() => () => handleEnd(), [handleEnd]);

  const isCallActive = callState !== "idle" && callState !== "connecting";

  const langLabel = {
    "hi-IN": "हिन्दी",
    "ur-PK": "اردو",
    "en-US": "English",
  }[currentLang];

  const stateInfo = () => {
    if (callState === "connecting") return { label: "Connecting…", color: "#f59e0b" };
    if (callState === "thinking") return { label: "Soch raha hoon…", color: "#38bdf8" };
    if (callState === "speaking") return { label: "Bol raha hoon… (interrupt kar sakte ho)", color: "#a78bfa" };
    if (isListening) return { label: "Sun raha hoon — bolo!", color: "#f87171" };
    if (callState === "active") return { label: "Tayaar hoon — Speak dabao", color: "#34d399" };
    return null;
  };

  const si = stateInfo();

  // Show speak button when: active and not listening, OR when AI is speaking (to interrupt)
  const showSpeakButton = isCallActive && !isListening &&
    (callState === "active" || callState === "speaking");

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        background: "linear-gradient(145deg, #060612 0%, #0a0a1a 40%, #0d0717 100%)",
        fontFamily: "'DM Sans', system-ui, sans-serif",
      }}
    >
      {/* Ambient blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute rounded-full" style={{ width: "600px", height: "600px", top: "-200px", left: "-200px", background: "radial-gradient(circle, rgba(88,28,220,0.06) 0%, transparent 70%)" }} />
        <div className="absolute rounded-full" style={{ width: "500px", height: "500px", bottom: "-150px", right: "-150px", background: "radial-gradient(circle, rgba(16,185,129,0.05) 0%, transparent 70%)" }} />
      </div>

      <div className="w-full max-w-xl flex flex-col gap-3 relative z-10">

        {/* ── Header ── */}
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2.5">
            <div className="w-2 h-2 rounded-full transition-all duration-500"
              style={{
                background: callState === "idle" ? "#334155" : callState === "connecting" ? "#f59e0b" : "#34d399",
                boxShadow: callState !== "idle" && callState !== "connecting" ? "0 0 8px rgba(52,211,153,0.6)" : "none",
                animation: callState === "connecting" ? "softPulse 1s infinite" : "none",
              }}
            />
            <span className="text-xs font-mono tracking-widest uppercase" style={{ color: "rgba(148,163,184,0.5)" }}>
              {callState === "idle" ? "offline" : callState === "connecting" ? "connecting" : "live"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {/* Language badge */}
            {isCallActive && (
              <span className="text-xs font-mono px-2 py-0.5 rounded-md"
                style={{
                  background: "rgba(139,92,246,0.12)",
                  border: "1px solid rgba(139,92,246,0.25)",
                  color: "rgba(196,181,253,0.8)",
                }}>
                {langLabel}
              </span>
            )}
            {callState !== "idle" && (
              <span className="text-xs font-mono tabular-nums"
                style={{ color: "rgba(148,163,184,0.4)", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)", padding: "2px 8px", borderRadius: "6px" }}>
                {formatTime(duration)}
              </span>
            )}
            <span className="text-xs font-mono" style={{ color: "rgba(148,163,184,0.3)" }}>AI Voice</span>
          </div>
        </div>

        {/* ── Main card ── */}
        <div className="overflow-hidden"
          style={{
            background: "rgba(10,10,26,0.95)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: "24px",
            boxShadow: "0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.03)",
          }}>

          {/* Video + AI */}
          <div className="grid grid-cols-2" style={{ minHeight: "220px" }}>
            {/* User */}
            <div className="relative" style={{ background: "#05050f", borderRight: "1px solid rgba(255,255,255,0.05)" }}>
              <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover"
                style={{ transform: "scaleX(-1)", minHeight: "220px" }} />
              {(callState === "idle" || !videoEnabled) && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3" style={{ background: "#05050f" }}>
                  <div className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                    <svg className="w-7 h-7" viewBox="0 0 24 24" fill="rgba(148,163,184,0.4)">
                      <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                    </svg>
                  </div>
                  <span className="text-xs" style={{ color: "rgba(148,163,184,0.25)" }}>
                    {videoEnabled ? "Camera inactive" : "No camera"}
                  </span>
                </div>
              )}
              <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs text-white"
                style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(8px)", padding: "4px 10px", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.08)" }}>
                {isListening && (
                  <span className="w-1.5 h-1.5 rounded-full"
                    style={{ background: "#f87171", boxShadow: "0 0 6px rgba(248,113,113,0.8)", animation: "softPulse 0.8s infinite" }} />
                )}
                <span style={{ color: "rgba(226,232,240,0.8)", fontSize: "11px" }}>You</span>
              </div>
            </div>

            {/* AI panel */}
            <div className="relative flex flex-col items-center justify-center"
              style={{ background: "linear-gradient(135deg, #06061a 0%, #0c0820 100%)", minHeight: "220px" }}>
              <div className="absolute inset-0"
                style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
              <AIOrb state={callState} />
              {/* Interrupt hint when speaking */}
              {callState === "speaking" && (
                <div className="absolute top-3 right-3 text-xs px-2 py-1 rounded-lg"
                  style={{ background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.3)", color: "rgba(196,181,253,0.7)", fontSize: "10px" }}>
                  Speak to interrupt
                </div>
              )}
              <div className="absolute bottom-3 left-3 text-xs"
                style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(8px)", padding: "4px 10px", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(196,181,253,0.8)", fontSize: "11px" }}>
                AI Assistant
              </div>
            </div>
          </div>

          {/* Status bar */}
          {si && (
            <div className="flex items-center gap-2 px-4 py-2.5"
              style={{ borderTop: "1px solid rgba(255,255,255,0.04)", background: "rgba(255,255,255,0.015)" }}>
              <div className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ background: si.color, boxShadow: `0 0 6px ${si.color}`, animation: "softPulse 1.5s infinite" }} />
              <span className="text-xs font-mono" style={{ color: si.color, opacity: 0.85 }}>{si.label}</span>
            </div>
          )}

          {/* Chat */}
          <div className="flex flex-col gap-3 overflow-y-auto px-4 py-3"
            style={{ height: "220px", borderTop: "1px solid rgba(255,255,255,0.04)", scrollbarWidth: "thin", scrollbarColor: "rgba(139,92,246,0.2) transparent" }}>
            {messages.length === 0 && callState === "idle" && (
              <div className="flex-1 flex flex-col items-center justify-center gap-2">
                <div className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.15)" }}>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="rgba(167,139,250,0.6)">
                    <path d="M12 1a11 11 0 100 22A11 11 0 0012 1zm1 15h-2v-4H9l3-5 3 5h-2v4z" />
                  </svg>
                </div>
                <p className="text-xs text-center leading-relaxed" style={{ color: "rgba(148,163,184,0.35)", maxWidth: "240px" }}>
                  Hindi, Urdu, ya English mein baat karein — AI samjhegi aur usi zuban mein jawab degi
                </p>
              </div>
            )}

            {messages.map((m) => <MessageBubble key={m.id} message={m} />)}

            {transcript && (
              <div className="flex gap-2.5 flex-row-reverse" style={{ animation: "fadeSlideIn 0.2s" }}>
                <div className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-white"
                  style={{ background: "linear-gradient(135deg, #1e293b, #334155)", border: "1px solid rgba(255,255,255,0.08)" }}>U</div>
                <div className="max-w-[76%] px-4 py-2.5 text-sm italic"
                  style={{ background: "rgba(139,92,246,0.05)", border: "1px dashed rgba(139,92,246,0.2)", borderRadius: "16px 4px 16px 16px", color: "rgba(196,181,253,0.5)" }}>
                  {transcript}
                </div>
              </div>
            )}

            {callState === "thinking" && (
              <div className="flex gap-2.5" style={{ animation: "fadeSlideIn 0.2s" }}>
                <div className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-white"
                  style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7)", boxShadow: "0 2px 8px rgba(139,92,246,0.3)" }}>AI</div>
                <div className="px-4 py-3 flex items-center gap-1.5"
                  style={{ background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.2)", borderRadius: "4px 16px 16px 16px" }}>
                  {[0, 0.18, 0.36].map((d, i) => (
                    <div key={i} className="w-1.5 h-1.5 rounded-full"
                      style={{ background: "rgba(167,139,250,0.7)", animation: `bounce 1s ease-in-out ${d}s infinite` }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Error */}
          {error && (
            <div className="mx-4 mb-3 flex items-center gap-2 px-3 py-2.5 text-xs"
              style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: "10px", color: "#fca5a5" }}>
              <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
              </svg>
              {error}
              <button onClick={() => setError(null)} className="ml-auto text-red-400/50 hover:text-red-400">✕</button>
            </div>
          )}

          {/* Controls */}
          <div className="flex items-center justify-between gap-3 px-5 py-4"
            style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>

            {/* Mic mute toggle */}
            <div className="flex items-center gap-2">
              {isCallActive && (
                <button
                  onClick={handleMicToggle}
                  disabled={callState === "thinking"}
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
                  style={{
                    background: isListening ? "rgba(248,113,113,0.15)" : "rgba(255,255,255,0.05)",
                    border: isListening ? "1px solid rgba(248,113,113,0.4)" : "1px solid rgba(255,255,255,0.08)",
                    color: isListening ? "#f87171" : "rgba(148,163,184,0.6)",
                    boxShadow: isListening ? "0 0 16px rgba(248,113,113,0.2)" : "none",
                    cursor: callState === "thinking" ? "not-allowed" : "pointer",
                    opacity: callState === "thinking" ? 0.3 : 1,
                  }}
                  title={callState === "speaking" ? "AI ko rok ke bolo" : isListening ? "Mic band karo" : "Mic chalu karo"}
                >
                  {isListening ? (
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <rect x="9" y="4" width="6" height="12" rx="3" />
                      <path d="M5 10a7 7 0 0014 0" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
                      <line x1="12" y1="19" x2="12" y2="22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="1" y1="1" x2="23" y2="23" />
                      <path d="M9 9v3a3 3 0 005.12 2.12M15 9.34V4a3 3 0 00-5.94-.6" />
                      <path d="M17 16.95A7 7 0 015 10v-1" />
                      <line x1="12" y1="19" x2="12" y2="22" strokeLinecap="round" />
                    </svg>
                  )}
                </button>
              )}
            </div>

            {/* Speak / Interrupt button — center */}
            <div className="flex-1 flex justify-center">
              {showSpeakButton && (
                <button
                  onClick={handleSpeakButton}
                  className="flex items-center gap-2 text-sm font-medium text-white transition-all duration-200"
                  style={{
                    background: callState === "speaking"
                      ? "linear-gradient(135deg, #dc2626, #f87171)"  // Red when interrupting
                      : "linear-gradient(135deg, #7c3aed, #a855f7)",
                    padding: "10px 24px",
                    borderRadius: "50px",
                    boxShadow: callState === "speaking"
                      ? "0 4px 20px rgba(220,38,38,0.4)"
                      : "0 4px 20px rgba(139,92,246,0.4)",
                    border: callState === "speaking"
                      ? "1px solid rgba(248,113,113,0.4)"
                      : "1px solid rgba(167,139,250,0.3)",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)"; }}
                >
                  {callState === "speaking" ? (
                    <>
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <rect x="9" y="4" width="6" height="12" rx="3" />
                        <path d="M5 10a7 7 0 0014 0" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" />
                        <line x1="12" y1="19" x2="12" y2="22" stroke="white" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                      Interrupt
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                        <rect x="9" y="4" width="6" height="12" rx="3" />
                        <path d="M5 10a7 7 0 0014 0" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" />
                        <line x1="12" y1="19" x2="12" y2="22" stroke="white" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                      Speak
                    </>
                  )}
                </button>
              )}
            </div>

            {/* Start / End */}
            <div>
              {callState === "idle" ? (
                <button onClick={handleStart}
                  className="flex items-center gap-2 text-sm font-medium text-white transition-all duration-200"
                  style={{
                    background: "linear-gradient(135deg, #059669, #0891b2)",
                    padding: "10px 22px", borderRadius: "50px",
                    boxShadow: "0 4px 20px rgba(5,150,105,0.35)",
                    border: "1px solid rgba(52,211,153,0.25)",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)"; }}
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.27-.27.67-.36 1-.2 1.1.4 2.3.6 3.6.6.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.29 21 3 13.71 3 4.5c0-.55.45-1 1-1H8c.55 0 1 .45 1 1 0 1.3.2 2.5.6 3.6.1.33.02.73-.2 1L6.6 10.8z" />
                  </svg>
                  Start Call
                </button>
              ) : (
                <button onClick={handleEnd}
                  className="flex items-center gap-2 text-sm font-medium transition-all duration-200"
                  style={{
                    background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
                    color: "#fca5a5", padding: "10px 18px", borderRadius: "50px",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(239,68,68,0.2)"; (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(239,68,68,0.1)"; (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)"; }}
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.27-.27.67-.36 1-.2 1.1.4 2.3.6 3.6.6.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.29 21 3 13.71 3 4.5c0-.55.45-1 1-1H8c.55 0 1 .45 1 1 0 1.3.2 2.5.6 3.6.1.33.02.73-.2 1L6.6 10.8z" transform="rotate(135 12 12)" />
                  </svg>
                  End
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        {callState === "idle" && (
          <p className="text-center text-xs" style={{ color: "rgba(148,163,184,0.25)" }}>
            Hindi • Urdu • English — Chrome ya Edge recommended
          </p>
        )}
      </div>
    </div>
  );
};