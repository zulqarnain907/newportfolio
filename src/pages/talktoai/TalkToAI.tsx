import { useEffect, useRef, useState, useCallback } from "react";
import { BASE_URL } from "../../APIs/APIs";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Message {
  id: string;
  role: "user" | "ai";
  text: string;
  timestamp: Date;
}

interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
  resultIndex: number;
}

interface SpeechRecognitionResultList {
  length: number;
  item(index: number): SpeechRecognitionResult;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionResult {
  isFinal: boolean;
  length: number;
  item(index: number): SpeechRecognitionAlternative;
  [index: number]: SpeechRecognitionAlternative;
}

interface SpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
  message: string;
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

declare var SpeechRecognition: { new(): SpeechRecognition };
declare var webkitSpeechRecognition: { new(): SpeechRecognition };

type CallState = "idle" | "connecting" | "active" | "thinking" | "speaking";

// ─── API: English Tutor (only English responses) ──────────────────────────────
const askEnglishTutor = async (
  history: { role: "user" | "assistant"; content: string }[],
  userMessage: string
): Promise<string> => {
  const res = await fetch(`${BASE_URL}/claude/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 500,
      system:
        "You are Ella, a warm, friendly English language tutor. " +
        "IMPORTANT RULES:" +
        "1. ALWAYS respond in ENGLISH only. Never use Hindi, Urdu, or any other language. " +
        "2. You are teaching English to a student. Be patient, encouraging, and natural. " +
        "3. Keep responses conversational and warm — like a video call with a real teacher. " +
        "4. If the user speaks in another language, gently remind them to practice English. " +
        "5. Correct mistakes kindly and offer simple examples. " +
        "6. Keep responses concise (1-2 short sentences) so they sound natural when spoken. " +
        "7. Never use markdown, bullet points, or special characters. " +
        "8. Sound like a real human tutor — use phrases like 'Great job!', 'Let me help you with that.', 'Try saying...'",
      messages: [...history, { role: "user", content: userMessage }],
    }),
  });

  if (!res.ok) throw new Error(`API error ${res.status}`);
  const data = await res.json();
  return (
    data?.data?.content?.find((b: { type: string }) => b.type === "text")?.text ??
    "Sorry, I'm having trouble connecting. Please try again!"
  );
};

// ─── Text-to-Speech (English) ─────────────────────────────────────────────────
const speakEnglish = (
  text: string,
  onEnd?: () => void,
  onStart?: () => void
): SpeechSynthesisUtterance => {
  window.speechSynthesis.cancel();

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  utter.rate = 0.92;
  utter.pitch = 1.05;
  utter.volume = 1;

  const assignVoiceAndSpeak = () => {
    const voices = window.speechSynthesis.getVoices();
    const preferredVoices = [
      "Google US English", "Samantha", "Microsoft Aria",
      "Microsoft Jenny", "Karen", "Daniel", "en-US"
    ];
    let chosen = voices.find((v) =>
      preferredVoices.some((p) => v.name.includes(p) || v.lang === p)
    );
    if (!chosen) chosen = voices.find((v) => v.lang.startsWith("en"));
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

// ─── Realistic Talking Avatar Component ───────────────────────────────────────
const TalkingAvatar = ({ state, isSpeaking }: { state: CallState; isSpeaking: boolean }) => {
  const [mouthOpen, setMouthOpen] = useState(0);
  const [eyeBlink, setEyeBlink] = useState(false);
  const [expression, setExpression] = useState<"neutral" | "happy" | "thinking">("neutral");
  const [headNod, setHeadNod] = useState(0);

  // Lip sync animation when speaking
  useEffect(() => {
    if (state === "speaking" && isSpeaking) {
      const interval = setInterval(() => {
        setMouthOpen(Math.random() * 0.65 + 0.2);
      }, 100);
      return () => clearInterval(interval);
    } else {
      setMouthOpen(0);
    }
  }, [state, isSpeaking]);

  // Random eye blink
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setEyeBlink(true);
      setTimeout(() => setEyeBlink(false), 140);
    }, 2800);
    return () => clearInterval(blinkInterval);
  }, []);

  // Expression changes based on state
  useEffect(() => {
    if (state === "speaking") setExpression("happy");
    else if (state === "thinking") setExpression("thinking");
    else setExpression("neutral");
  }, [state]);

  // Gentle head nod when thinking
  useEffect(() => {
    if (state === "thinking") {
      const interval = setInterval(() => {
        setHeadNod(prev => (prev === 0 ? 4 : 0));
      }, 800);
      return () => clearInterval(interval);
    } else {
      setHeadNod(0);
    }
  }, [state]);

  const getEyeShape = () => {
    if (eyeBlink) return "M10 14 Q12 12 14 14";
    if (expression === "happy") return "M10 13.5 Q12 11.5 14 13.5";
    return "M10 13.5 Q12 12 14 13.5";
  };

  const getMouthShape = () => {
    if (state === "speaking" && isSpeaking) {
      const open = mouthOpen;
      return `M8 18 Q12 ${22 - open * 8} 16 18`;
    }
    if (expression === "happy") return "M8 18 Q12 20.5 16 18";
    if (expression === "thinking") return "M9 18 Q12 16 15 18";
    return "M9 18 Q12 17 15 18";
  };

  const getEyebrowShape = () => {
    if (expression === "thinking") return "M9 10 Q11 8.5 13 10";
    if (expression === "happy") return "M9 10.5 Q11 9 13 10.5";
    return "M9 10.5 Q11 10 13 10.5";
  };

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Outer glow rings */}
      <div className="relative flex items-center justify-center">
        {state === "speaking" && [1, 2, 3].map((ring) => (
          <div
            key={ring}
            className="absolute rounded-full"
            style={{
              width: `${150 + ring * 28}px`,
              height: `${150 + ring * 28}px`,
              border: "1px solid rgba(139, 92, 246, 0.35)",
              animation: `rippleOut 2.2s ease-out ${ring * 0.45}s infinite`,
            }}
          />
        ))}

        {/* Avatar Circle with realistic styling */}
        <div
          className="relative rounded-full flex items-center justify-center transition-all duration-300"
          style={{
            width: "170px",
            height: "170px",
            background: "radial-gradient(circle at 35% 30%, #2a1f3a, #110c1c)",
            boxShadow: state === "speaking"
              ? "0 0 40px rgba(139,92,246,0.6), 0 0 80px rgba(139,92,246,0.2)"
              : state === "thinking"
              ? "0 0 25px rgba(56,189,248,0.5)"
              : "0 12px 35px rgba(0,0,0,0.5)",
            border: "2px solid rgba(167, 139, 250, 0.4)",
            transform: `translateY(${headNod}px)`,
          }}
        >
          {/* SVG Avatar Face - realistic & friendly */}
          <svg width="130" height="130" viewBox="0 0 24 24" fill="none" className="relative z-10">
            {/* Face base */}
            <circle cx="12" cy="13" r="9.2" fill="#F5CBA7" stroke="#D4A06A" strokeWidth="0.6" />
            
            {/* Eyes */}
            <path d={getEyeShape()} stroke="#4A2E1E" strokeWidth="1.3" fill="none" strokeLinecap="round" />
            <path d={getEyeShape().replace(/10/g, "14")} stroke="#4A2E1E" strokeWidth="1.3" fill="none" strokeLinecap="round" />
            
            {/* Eyebrows */}
            <path d={getEyebrowShape()} stroke="#5D4037" strokeWidth="0.9" fill="none" strokeLinecap="round" />
            <path d={getEyebrowShape().replace(/9/g, "13").replace(/10/g, "14").replace(/11/g, "15")} stroke="#5D4037" strokeWidth="0.9" fill="none" strokeLinecap="round" />
            
            {/* Nose */}
            <path d="M12 14 L12 15.5 L13 16" stroke="#C68642" strokeWidth="0.8" fill="none" strokeLinecap="round" />
            
            {/* Mouth */}
            <path d={getMouthShape()} stroke="#B83A2E" strokeWidth="1" fill="none" strokeLinecap="round" />
            
            {/* Blush */}
            <ellipse cx="7.5" cy="16" rx="1.8" ry="1.2" fill="#FFB6C1" opacity="0.5" />
            <ellipse cx="16.5" cy="16" rx="1.8" ry="1.2" fill="#FFB6C1" opacity="0.5" />
            
            {/* Thinking bubble dots */}
            {state === "thinking" && (
              <>
                <circle cx="19.5" cy="8" r="0.9" fill="#38bdf8" opacity="0.7">
                  <animate attributeName="opacity" values="0.2;1;0.2" dur="0.9s" repeatCount="indefinite" begin="0s" />
                </circle>
                <circle cx="21" cy="6.5" r="0.7" fill="#38bdf8" opacity="0.5">
                  <animate attributeName="opacity" values="0.2;1;0.2" dur="0.9s" repeatCount="indefinite" begin="0.3s" />
                </circle>
                <circle cx="22.5" cy="5.2" r="0.5" fill="#38bdf8" opacity="0.3">
                  <animate attributeName="opacity" values="0.1;0.8;0.1" dur="0.9s" repeatCount="indefinite" begin="0.6s" />
                </circle>
              </>
            )}
            
            {/* Sparkle when speaking */}
            {state === "speaking" && (
              <g opacity="0.7">
                <circle cx="3" cy="5" r="1" fill="#c4b5fd">
                  <animate attributeName="opacity" values="0;1;0" dur="0.8s" repeatCount="indefinite" />
                </circle>
                <circle cx="21" cy="4" r="0.8" fill="#c4b5fd">
                  <animate attributeName="opacity" values="0;1;0" dur="0.6s" repeatCount="indefinite" begin="0.3s" />
                </circle>
              </g>
            )}
          </svg>
        </div>
      </div>

      {/* Name & Title */}
      <div className="mt-4 text-center">
        <h2 className="text-xl font-semibold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
          Ella
        </h2>
        <div className="flex items-center justify-center gap-1 mt-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-purple-300/70">English Tutor</span>
        </div>
      </div>

      {/* Speaking waveform indicator */}
      {state === "speaking" && (
        <div className="absolute -bottom-8 flex gap-1.5 mt-2">
          {[0.2, 0.5, 0.9, 0.7, 0.4].map((h, i) => (
            <div
              key={i}
              className="w-1.5 bg-purple-400 rounded-full"
              style={{
                height: `${h * 14}px`,
                animation: `wavePop 0.35s ease-in-out ${i * 0.08}s infinite alternate`,
              }}
            />
          ))}
        </div>
      )}

      <style>{`
        @keyframes rippleOut {
          0% { opacity: 0.5; transform: scale(0.95); }
          100% { opacity: 0; transform: scale(1.35); }
        }
        @keyframes wavePop {
          from { transform: scaleY(0.4); }
          to { transform: scaleY(1.2); }
        }
      `}</style>
    </div>
  );
};

// ─── Message Bubble ───────────────────────────────────────────────────────────
const MessageBubble = ({ message }: { message: Message }) => {
  const isAI = message.role === "ai";
  const time = message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <div className={`flex gap-2.5 ${isAI ? "flex-row" : "flex-row-reverse"} animate-fadeSlideUp`}>
      <div
        className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-[11px] font-bold text-white"
        style={{
          background: isAI ? "linear-gradient(135deg, #7c3aed, #a855f7)" : "linear-gradient(135deg, #1e293b, #334155)",
        }}
      >
        {isAI ? "E" : "U"}
      </div>
      <div className="flex flex-col gap-0.5 max-w-[78%]">
        <div
          className="px-3.5 py-2 text-sm leading-relaxed"
          style={{
            background: isAI ? "rgba(139,92,246,0.1)" : "rgba(255,255,255,0.06)",
            borderRadius: isAI ? "4px 16px 16px 16px" : "16px 4px 16px 16px",
            color: isAI ? "#d9c9ff" : "#e2e8f0",
            border: isAI ? "0.5px solid rgba(139,92,246,0.25)" : "0.5px solid rgba(255,255,255,0.06)",
          }}
        >
          {message.text}
        </div>
        <span className="text-[9px] px-1 text-white/30">{time}</span>
      </div>
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
export const TalkToAI = () => {
  const chatEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const historyRef = useRef<{ role: "user" | "assistant"; content: string }[]>([]);
  const wasInterruptedRef = useRef(false);
  const [isAISpeaking, setIsAISpeaking] = useState(false);

  const [callState, setCallState] = useState<CallState>("idle");
  const [messages, setMessages] = useState<Message[]>([]);
  const [transcript, setTranscript] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [duration, setDuration] = useState(0);

  // Timer
  useEffect(() => {
    if (callState === "idle") {
      setDuration(0);
      return;
    }
    const t = setInterval(() => setDuration((d) => d + 1), 1000);
    return () => clearInterval(t);
  }, [callState]);

  const formatTime = (s: number) => `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, transcript]);

  const addMessage = (role: "user" | "ai", text: string) =>
    setMessages((prev) => [...prev, { id: crypto.randomUUID(), role, text, timestamp: new Date() }]);

  // Interrupt AI
  const interruptAI = useCallback(() => {
    wasInterruptedRef.current = true;
    window.speechSynthesis.cancel();
    setIsAISpeaking(false);
    setCallState("active");
  }, []);

  // Start listening (Speech Recognition)
  const startListening = useCallback(() => {
    if (callState === "speaking") {
      interruptAI();
      setTimeout(() => startListening(), 200);
      return;
    }

    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) {
      setError("Speech recognition not supported. Please use Chrome or Edge.");
      return;
    }

    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch {}
    }

    const rec = new SR();
    rec.lang = "en-US";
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

        setTranscript("");
        addMessage("user", final);
        setCallState("thinking");
        wasInterruptedRef.current = false;

        try {
          const reply = await askEnglishTutor(historyRef.current, final);
          historyRef.current = [
            ...historyRef.current,
            { role: "user", content: final },
            { role: "assistant", content: reply },
          ];
          addMessage("ai", reply);
          setCallState("speaking");
          setIsAISpeaking(true);

          speakEnglish(
            reply,
            () => {
              setIsAISpeaking(false);
              if (!wasInterruptedRef.current) {
                setCallState("active");
                setTimeout(() => startListening(), 500);
              }
            },
            () => setIsAISpeaking(true)
          );
        } catch {
          const errorMsg = "Sorry, I'm having trouble connecting. Please try again!";
          addMessage("ai", errorMsg);
          speakEnglish(errorMsg, () => {
            setIsAISpeaking(false);
            setCallState("active");
          });
        }
      }
    };

    rec.onerror = (e: SpeechRecognitionErrorEvent) => {
      setIsListening(false);
      if (e.error !== "no-speech" && e.error !== "aborted") {
        setError(`Mic error: ${e.error}`);
      }
      if (callState !== "idle") setCallState("active");
    };

    try {
      rec.start();
    } catch (err) {
      console.warn(err);
    }
  }, [callState, interruptAI]);

  // Start call
  const handleStart = useCallback(() => {
    setError(null);
    setMessages([]);
    historyRef.current = [];
    wasInterruptedRef.current = false;
    setCallState("connecting");

    setTimeout(() => {
      setCallState("active");
      const greeting = "Hello! I'm Ella, your English tutor. I'll help you practice English conversation naturally. Just speak to me anytime. Ready to learn?";
      addMessage("ai", greeting);
      speakEnglish(greeting, () => {
        setCallState("active");
        setTimeout(() => startListening(), 400);
      });
    }, 800);
  }, [startListening]);

  const handleEnd = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsAISpeaking(false);
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch {}
    }
    setCallState("idle");
    setTranscript("");
    setIsListening(false);
    wasInterruptedRef.current = false;
  }, []);

  // Manual mic toggle
  const handleMicToggle = useCallback(() => {
    if (callState === "speaking") {
      interruptAI();
      setTimeout(() => startListening(), 200);
    } else if (isListening) {
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch {}
      }
    } else if (callState === "active") {
      startListening();
    }
  }, [isListening, callState, startListening, interruptAI]);

  useEffect(() => () => handleEnd(), [handleEnd]);

  const isCallActive = callState !== "idle" && callState !== "connecting";
  const getStatusText = () => {
    if (callState === "connecting") return "Connecting...";
    if (callState === "thinking") return "Ella is thinking...";
    if (callState === "speaking") return "Ella is speaking...";
    if (isListening) return "Listening to you...";
    if (callState === "active") return "Ready — tap mic to speak";
    return "Not connected";
  };

  const getStatusColor = () => {
    if (callState === "speaking") return "#a78bfa";
    if (callState === "thinking") return "#38bdf8";
    if (isListening) return "#f87171";
    if (callState === "active") return "#34d399";
    return "#64748b";
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-3"
      style={{
        background: "radial-gradient(ellipse at 30% 40%, #0b0b1a, #03030a)",
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
    >
      <div className="w-full max-w-md flex flex-col h-[95vh] max-h-[800px] relative">
        {/* Header */}
        <div className="flex items-center justify-between px-2 py-2">
          <div className="flex items-center gap-2 bg-black/30 backdrop-blur-md px-3 py-1.5 rounded-full">
            <div className={`w-2 h-2 rounded-full ${callState !== "idle" && callState !== "connecting" ? "bg-emerald-400 animate-pulse" : "bg-gray-500"}`} />
            <span className="text-[11px] font-mono text-white/50 uppercase tracking-wider">
              {callState === "idle" ? "offline" : "live call"}
            </span>
          </div>
          {isCallActive && (
            <div className="bg-black/30 backdrop-blur-md px-3 py-1.5 rounded-full text-[12px] font-mono text-white/60">
              {formatTime(duration)}
            </div>
          )}
        </div>

        {/* Main Avatar Area */}
        <div className="flex-1 flex flex-col items-center justify-center">
          <TalkingAvatar state={callState} isSpeaking={isAISpeaking} />

          {/* Status indicator */}
          <div
            className="mt-6 px-4 py-2 rounded-full text-xs font-medium backdrop-blur-md"
            style={{
              background: "rgba(0,0,0,0.5)",
              border: `0.5px solid ${getStatusColor()}40`,
              color: getStatusColor(),
            }}
          >
            {getStatusText()}
          </div>
        </div>

        {/* Chat Transcript Panel */}
        <div
          className="mx-2 mb-3 rounded-2xl overflow-y-auto"
          style={{
            maxHeight: "160px",
            background: "rgba(0,0,0,0.35)",
            backdropFilter: "blur(12px)",
            border: "0.5px solid rgba(255,255,255,0.05)",
          }}
        >
          <div className="p-3 flex flex-col gap-2">
            {messages.length === 0 && callState === "idle" && (
              <div className="text-center py-4">
                <p className="text-xs text-white/30">Tap "Start" and speak English naturally</p>
              </div>
            )}
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
            {transcript && (
              <div className="flex gap-2.5 flex-row-reverse animate-fadeSlideUp">
                <div className="w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center text-[11px] font-bold text-white">U</div>
                <div className="px-3 py-2 text-sm italic bg-purple-500/5 border border-dashed border-purple-500/20 rounded-2xl text-purple-300/60 max-w-[78%]">
                  {transcript}
                </div>
              </div>
            )}
            {callState === "thinking" && (
              <div className="flex gap-2.5 items-center animate-fadeSlideUp">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-[11px] font-bold text-white">E</div>
                <div className="flex gap-1.5 px-4 py-2 bg-purple-500/10 rounded-2xl">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: "0s" }} />
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: "0.15s" }} />
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: "0.3s" }} />
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mx-2 mb-2 px-3 py-2 text-xs bg-red-500/10 border border-red-500/20 rounded-xl text-red-300 flex justify-between items-center">
            <span>{error}</span>
            <button onClick={() => setError(null)} className="text-red-400/70">✕</button>
          </div>
        )}

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 pb-6 pt-2">
          {callState === "idle" ? (
            <button
              onClick={handleStart}
              className="flex items-center gap-2 px-8 py-3.5 rounded-full text-white font-semibold text-base shadow-xl transition-transform active:scale-95"
              style={{
                background: "linear-gradient(135deg, #059669, #0d9488)",
                boxShadow: "0 8px 24px rgba(5,150,105,0.3)",
              }}
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.27-.27.67-.36 1-.2 1.1.4 2.3.6 3.6.6.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.29 21 3 13.71 3 4.5c0-.55.45-1 1-1H8c.55 0 1 .45 1 1 0 1.3.2 2.5.6 3.6.1.33.02.73-.2 1L6.6 10.8z" />
              </svg>
              Start Call
            </button>
          ) : (
            <>
              <button
                onClick={handleMicToggle}
                disabled={callState === "thinking"}
                className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-200 shadow-xl ${
                  isListening ? "listening" : callState === "speaking" ? "active" : ""
                }`}
                style={{
                  background: isListening
                    ? "linear-gradient(135deg, #7c3aed, #a855f7)"
                    : callState === "speaking"
                    ? "linear-gradient(135deg, #dc2626, #ef4444)"
                    : "linear-gradient(135deg, #1e293b, #0f172a)",
                  border: isListening ? "2px solid #c4b5fd" : "1.5px solid rgba(139,92,246,0.4)",
                  boxShadow: isListening ? "0 0 25px rgba(139,92,246,0.6)" : "0 8px 20px rgba(0,0,0,0.4)",
                  cursor: callState === "thinking" ? "not-allowed" : "pointer",
                  opacity: callState === "thinking" ? 0.5 : 1,
                }}
              >
                {isListening ? (
                  <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="9" y="4" width="6" height="12" rx="3" />
                    <path d="M5 10a7 7 0 0014 0" stroke="white" strokeWidth="2" fill="none" />
                  </svg>
                ) : callState === "speaking" ? (
                  <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="6" y="4" width="4" height="16" rx="1" />
                    <rect x="14" y="4" width="4" height="16" rx="1" />
                  </svg>
                ) : (
                  <svg className="w-7 h-7 text-white/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 2a3 3 0 00-3 3v4a3 3 0 006 0V5a3 3 0 00-3-3z" />
                    <path d="M19 10v2a7 7 0 01-14 0v-2" strokeLinecap="round" />
                    <line x1="12" y1="19" x2="12" y2="22" strokeLinecap="round" />
                  </svg>
                )}
              </button>

              <button
                onClick={handleEnd}
                className="px-5 py-3 rounded-full text-sm font-medium transition-all bg-red-500/10 border border-red-500/30 text-red-300 active:scale-95"
              >
                End Call
              </button>
            </>
          )}
        </div>

        {/* Hint */}
        {callState === "idle" && (
          <p className="text-center text-[10px] text-white/20 pb-3">
            Tap Start • Speak English naturally • Ella will reply like a real tutor
          </p>
        )}
      </div>

      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeSlideUp {
          animation: fadeSlideUp 0.2s ease-out;
        }
        @keyframes pulseLive {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
};