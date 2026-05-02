// import React, { useEffect, useRef, useState, useCallback } from "react";
// import { BASE_URL } from "../../APIs/APIs";

// // ─── Types ────────────────────────────────────────────────────────────────────
// interface Message {
//   id: string;
//   role: "user" | "ai";
//   text: string;
//   timestamp: Date;
// }

// interface SpeechRecognitionEvent extends Event {
//   results: SpeechRecognitionResultList;
//   resultIndex: number;
// }
// interface SpeechRecognitionResultList {
//   length: number;
//   item(index: number): SpeechRecognitionResult;
//   [index: number]: SpeechRecognitionResult;
// }
// interface SpeechRecognitionResult {
//   isFinal: boolean;
//   length: number;
//   item(index: number): SpeechRecognitionAlternative;
//   [index: number]: SpeechRecognitionAlternative;
// }
// interface SpeechRecognitionAlternative {
//   transcript: string;
//   confidence: number;
// }
// interface SpeechRecognitionErrorEvent extends Event {
//   error: string;
//   message: string;
// }
// interface SpeechRecognition extends EventTarget {
//   lang: string;
//   continuous: boolean;
//   interimResults: boolean;
//   maxAlternatives: number;
//   onstart: ((this: SpeechRecognition, ev: Event) => void) | null;
//   onend: ((this: SpeechRecognition, ev: Event) => void) | null;
//   onresult: ((this: SpeechRecognition, ev: SpeechRecognitionEvent) => void) | null;
//   onerror: ((this: SpeechRecognition, ev: SpeechRecognitionErrorEvent) => void) | null;
//   start(): void;
//   stop(): void;
//   abort(): void;
// }

// declare global {
//   interface Window {
//     SpeechRecognition: { new(): SpeechRecognition };
//     webkitSpeechRecognition: { new(): SpeechRecognition };
//   }
// }

// type CallState = "idle" | "connecting" | "active" | "thinking" | "speaking";

// // ─── Voice Options ────────────────────────────────────────────────────────────
// interface VoiceProfile {
//   id: string;
//   name: string;
//   subtitle: string;
//   lang: string;
//   flag: string;
//   emoji: string;
//   color: string;
//   rate: number;
//   pitch: number;
//   voiceKeywords: string[];
// }

// const VOICE_PROFILES: VoiceProfile[] = [
//   {
//     id: "priya",
//     name: "Priya",
//     subtitle: "Friendly Didi",
//     lang: "hi-IN",
//     flag: "🇮🇳",
//     emoji: "👩‍🏫",
//     color: "#f472b6",
//     rate: 0.88,
//     pitch: 1.1,
//     voiceKeywords: ["Google हिन्दी", "Lekha", "hi-IN", "Hindi"],
//   },
//   {
//     id: "riya",
//     name: "Riya",
//     subtitle: "Cool Bestie",
//     lang: "en-IN",
//     flag: "🇮🇳",
//     emoji: "👩‍💼",
//     color: "#a78bfa",
//     rate: 0.92,
//     pitch: 1.05,
//     voiceKeywords: ["Google हिन्दी", "en-IN", "Neerja", "Rishi"],
//   },
//   {
//     id: "arjun",
//     name: "Arjun",
//     subtitle: "Motivating Bhai",
//     lang: "en-IN",
//     flag: "🇮🇳",
//     emoji: "👨‍💻",
//     color: "#38bdf8",
//     rate: 0.9,
//     pitch: 0.95,
//     voiceKeywords: ["en-IN", "Rishi", "Google हिन्दी"],
//   },
//   {
//     id: "emma",
//     name: "Emma",
//     subtitle: "British Teacher",
//     lang: "en-GB",
//     flag: "🇬🇧",
//     emoji: "👩‍🎓",
//     color: "#34d399",
//     rate: 0.88,
//     pitch: 1.08,
//     voiceKeywords: ["Google UK English Female", "Serena", "Moira", "en-GB"],
//   },
//   {
//     id: "oliver",
//     name: "Oliver",
//     subtitle: "Calm Guide",
//     lang: "en-GB",
//     flag: "🇬🇧",
//     emoji: "👨‍🏫",
//     color: "#fb923c",
//     rate: 0.86,
//     pitch: 0.92,
//     voiceKeywords: ["Google UK English Male", "Daniel", "en-GB"],
//   },
//   {
//     id: "sarah",
//     name: "Sarah",
//     subtitle: "US English Pro",
//     lang: "en-US",
//     flag: "🇺🇸",
//     emoji: "👩‍🔬",
//     color: "#f59e0b",
//     rate: 0.9,
//     pitch: 1.05,
//     voiceKeywords: ["Samantha", "Google US English", "en-US", "Aria"],
//   },
// ];

// // ─── API ──────────────────────────────────────────────────────────────────────
// const askEnglishTutor = async (
//   history: { role: "user" | "assistant"; content: string }[],
//   userMessage: string,
//   voiceId: string
// ): Promise<string> => {
//   const profile = VOICE_PROFILES.find((v) => v.id === voiceId);
//   const isHindiVoice = profile?.lang === "hi-IN";

//   const systemPrompt = `You are ${profile?.name || "Priya"}, a warm and super friendly English tutor for Indian students who speak Hindi/Hinglish.

// YOUR PERSONALITY:
// - You are like a close friend who motivates and supports
// - You use Hinglish naturally — mix Hindi words to make user comfortable
// - NEVER make user feel embarrassed about mistakes
// - Celebrate every attempt with genuine excitement
// - Use Indian expressions: "Arre wah!", "Ekdam sahi!", "Bilkul sahi bola!", "Shabash!"

// LANGUAGE RULES:
// ${isHindiVoice
//     ? `- Respond MOSTLY in Hindi with English words mixed in
// - Example: "Arre wah! Bohot acha bola tumne! Ab 'I am going' ko thoda aur practice karte hain"`
//     : `- Respond in simple English with occasional Hindi/Hinglish words
// - Example: "Arre very good! Your sentence was almost perfect! Bas thoda sa change — say 'I went' instead of 'I go'"`
//   }

// TEACHING STYLE:
// 1. ALWAYS acknowledge what user said first (never ignore)
// 2. Find what was GOOD before correcting
// 3. Give ONE correction at a time — not multiple
// 4. Show the CORRECT version clearly: 'Say this: "I went to school"'
// 5. Keep responses SHORT — 2-3 sentences max
// 6. End with encouragement or a simple follow-up question
// 7. If user speaks Hindi, gently guide them to repeat in English

// NEVER:
// - Never use markdown, asterisks, bullet points
// - Never say "As an AI" or "I am a language model"
// - Never give long lectures
// - Never correct more than one thing at a time`;

//   const res = await fetch(`${BASE_URL}/claude/chat`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({
//       model: "claude-sonnet-4-20250514",
//       max_tokens: 200,
//       system: systemPrompt,
//       messages: [...history, { role: "user", content: userMessage }],
//     }),
//   });

//   if (!res.ok) throw new Error(`API error ${res.status}`);
//   const data = await res.json();
//   return (
//     data?.data?.content?.find((b: { type: string }) => b.type === "text")?.text ??
//     "Koi baat nahi! Dobara try karo, main hoon na! Try again!"
//   );
// };

// // ─── TTS Helper ───────────────────────────────────────────────────────────────
// const speakText = (
//   text: string,
//   profile: VoiceProfile,
//   onStart?: () => void,
//   onEnd?: () => void
// ) => {
//   window.speechSynthesis.cancel();
//   const utter = new SpeechSynthesisUtterance(text);
//   utter.lang = profile.lang;
//   utter.rate = profile.rate;
//   utter.pitch = profile.pitch;
//   utter.volume = 1;

//   const pickVoiceAndSpeak = () => {
//     const voices = window.speechSynthesis.getVoices();
//     let chosen: SpeechSynthesisVoice | undefined;
//     for (const kw of profile.voiceKeywords) {
//       chosen = voices.find((v) => v.name.includes(kw) || v.lang === kw || v.lang.startsWith(kw));
//       if (chosen) break;
//     }
//     if (!chosen) chosen = voices.find((v) => v.lang.startsWith(profile.lang.slice(0, 2)));
//     if (chosen) utter.voice = chosen;
//     if (onStart) utter.onstart = onStart;
//     if (onEnd) utter.onend = onEnd;
//     window.speechSynthesis.speak(utter);
//   };

//   if (window.speechSynthesis.getVoices().length > 0) {
//     pickVoiceAndSpeak();
//   } else {
//     window.speechSynthesis.onvoiceschanged = pickVoiceAndSpeak;
//   }
// };

// // ─── Sound Wave Bars ──────────────────────────────────────────────────────────
// const SoundWave: React.FC<{ active: boolean; color: string }> = ({ active, color }) => (
//   <div className="flex items-center justify-center gap-[3px] h-10">
//     {[0.4, 0.7, 1, 0.85, 0.6, 0.9, 0.5, 0.75, 1, 0.65, 0.45, 0.8].map((h, i) => (
//       <div
//         key={i}
//         className="rounded-full transition-all duration-100"
//         style={{
//           width: "3px",
//           background: color,
//           height: active ? `${h * 32}px` : "4px",
//           opacity: active ? 0.9 : 0.3,
//           animation: active ? `waveBar 0.6s ease-in-out ${i * 0.05}s infinite alternate` : "none",
//           transform: "scaleY(1)",
//         }}
//       />
//     ))}
//   </div>
// );

// // ─── Voice Card ───────────────────────────────────────────────────────────────
// const VoiceCard: React.FC<{
//   profile: VoiceProfile;
//   selected: boolean;
//   onSelect: () => void;
//   disabled: boolean;
// }> = ({ profile, selected, onSelect, disabled }) => (
//   <button
//     onClick={onSelect}
//     disabled={disabled}
//     className="flex flex-col items-center gap-1.5 p-3 rounded-2xl transition-all duration-200 active:scale-95"
//     style={{
//       background: selected
//         ? `linear-gradient(135deg, ${profile.color}25, ${profile.color}10)`
//         : "rgba(255,255,255,0.04)",
//       border: `1.5px solid ${selected ? profile.color : "rgba(255,255,255,0.08)"}`,
//       boxShadow: selected ? `0 0 20px ${profile.color}30` : "none",
//       cursor: disabled ? "not-allowed" : "pointer",
//       opacity: disabled ? 0.6 : 1,
//     }}
//   >
//     <span className="text-2xl leading-none">{profile.emoji}</span>
//     <span className="text-[11px] font-bold text-white leading-none">{profile.name}</span>
//     <span className="text-[9px] leading-none" style={{ color: profile.color }}>
//       {profile.flag} {profile.subtitle}
//     </span>
//     {selected && (
//       <div
//         className="w-1.5 h-1.5 rounded-full mt-0.5"
//         style={{ background: profile.color }}
//       />
//     )}
//   </button>
// );

// // ─── Message Bubble ───────────────────────────────────────────────────────────
// const MessageBubble: React.FC<{
//   message: Message;
//   isLatest: boolean;
//   aiColor: string;
// }> = ({ message, isLatest, aiColor }) => {
//   const isAI = message.role === "ai";
//   const time = message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

//   return (
//     <div
//       className="flex gap-2 items-end"
//       style={{
//         flexDirection: isAI ? "row" : "row-reverse",
//         animation: "fadeSlideUp 0.25s ease-out forwards",
//       }}
//     >
//       {/* Avatar dot */}
//       <div
//         className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-[9px] font-black mb-4"
//         style={{
//           background: isAI
//             ? `linear-gradient(135deg, ${aiColor}, ${aiColor}99)`
//             : "linear-gradient(135deg, #334155, #1e293b)",
//           boxShadow: isAI ? `0 2px 10px ${aiColor}50` : "none",
//         }}
//       >
//         {isAI ? "AI" : "Me"}
//       </div>

//       <div className="flex flex-col gap-1 max-w-[76%]" style={{ alignItems: isAI ? "flex-start" : "flex-end" }}>
//         <div
//           className="px-4 py-2.5 text-sm leading-relaxed"
//           style={{
//             background: isAI
//               ? `linear-gradient(135deg, ${aiColor}18, ${aiColor}08)`
//               : "rgba(255,255,255,0.09)",
//             borderRadius: isAI ? "4px 18px 18px 18px" : "18px 4px 18px 18px",
//             color: isAI ? "#f1f0ff" : "#e2e8f0",
//             border: isAI
//               ? `1px solid ${aiColor}35`
//               : "1px solid rgba(255,255,255,0.08)",
//             borderLeft: isLatest && isAI ? `3px solid ${aiColor}` : undefined,
//           }}
//         >
//           {message.text}
//         </div>
//         <span className="text-[9px] px-1" style={{ color: "rgba(255,255,255,0.2)" }}>
//           {time}
//         </span>
//       </div>
//     </div>
//   );
// };

// // ─── Typing Indicator ─────────────────────────────────────────────────────────
// const TypingIndicator: React.FC<{ color: string }> = ({ color }) => (
//   <div className="flex gap-2 items-end" style={{ animation: "fadeSlideUp 0.2s ease-out" }}>
//     <div
//       className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-[9px] font-black"
//       style={{ background: `linear-gradient(135deg, ${color}, ${color}99)` }}
//     >
//       AI
//     </div>
//     <div
//       className="px-4 py-3 rounded-t-2xl rounded-br-2xl"
//       style={{
//         background: `${color}15`,
//         border: `1px solid ${color}30`,
//       }}
//     >
//       <div className="flex gap-1.5 items-center">
//         {[0, 0.2, 0.4].map((delay) => (
//           <div
//             key={delay}
//             className="w-1.5 h-1.5 rounded-full"
//             style={{
//               background: color,
//               animation: `typingDot 1s ease-in-out ${delay}s infinite`,
//             }}
//           />
//         ))}
//       </div>
//     </div>
//   </div>
// );

// // ─── Main Component ───────────────────────────────────────────────────────────
// export const TalkToAI: React.FC = () => {
//   const chatEndRef = useRef<HTMLDivElement>(null);
//   const chatContainerRef = useRef<HTMLDivElement>(null);
//   const recognitionRef = useRef<SpeechRecognition | null>(null);
//   const historyRef = useRef<{ role: "user" | "assistant"; content: string }[]>([]);
//   const wasInterruptedRef = useRef(false);
//   const startListeningRef = useRef<() => void>(() => {});

//   const [selectedVoiceId, setSelectedVoiceId] = useState("priya");
//   const [showVoicePicker, setShowVoicePicker] = useState(false);
//   const [callState, setCallState] = useState<CallState>("idle");
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [interimTranscript, setInterimTranscript] = useState("");
//   const [isListening, setIsListening] = useState(false);
//   const [isAISpeaking, setIsAISpeaking] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const [duration, setDuration] = useState(0);
//   const [confidence, setConfidence] = useState(0);

//   const selectedProfile = VOICE_PROFILES.find((v) => v.id === selectedVoiceId)!;
//   const isCallActive = callState !== "idle" && callState !== "connecting";

//   // ── Timer ──────────────────────────────────────────────────────────────────
//   useEffect(() => {
//     if (callState === "idle") { setDuration(0); return; }
//     const t = setInterval(() => setDuration((d) => d + 1), 1000);
//     return () => clearInterval(t);
//   }, [callState]);

//   const formatTime = (s: number) =>
//     `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

//   // ── Auto-scroll ────────────────────────────────────────────────────────────
//   useEffect(() => {
//     setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
//   }, [messages, interimTranscript, callState]);

//   const addMessage = useCallback((role: "user" | "ai", text: string) => {
//     setMessages((prev) => [
//       ...prev,
//       { id: crypto.randomUUID(), role, text, timestamp: new Date() },
//     ]);
//   }, []);

//   const updateConfidence = useCallback((aiText: string) => {
//     setConfidence((prev) => {
//       const bump =
//         /great|excellent|perfect|shabash|ekdam|wah/i.test(aiText) ? 7
//           : /good|nice|sahi|acha/i.test(aiText) ? 4
//             : 2;
//       return Math.min(prev + bump, 100);
//     });
//   }, []);

//   // ── Interrupt AI speaking ──────────────────────────────────────────────────
//   const interruptAI = useCallback(() => {
//     wasInterruptedRef.current = true;
//     window.speechSynthesis.cancel();
//     setIsAISpeaking(false);
//     setCallState("active");
//   }, []);

//   // ── Start Listening ────────────────────────────────────────────────────────
//   const startListening = useCallback(() => {
//     const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
//     if (!SR) {
//       setError("Speech not supported. Please use Chrome or Edge browser.");
//       return;
//     }

//     try { recognitionRef.current?.stop(); } catch { /* ignore */ }

//     const rec = new SR();
//     rec.lang = "en-IN"; // en-IN catches Hinglish well
//     rec.interimResults = true;
//     rec.continuous = false;
//     rec.maxAlternatives = 1;
//     recognitionRef.current = rec;

//     rec.onstart = () => { setIsListening(true); setError(null); };
//     rec.onend = () => setIsListening(false);

//     rec.onresult = async (e: SpeechRecognitionEvent) => {
//       const interim = Array.from(e.results)
//         .map((r) => r[0].transcript)
//         .join("");
//       setInterimTranscript(interim);

//       if (e.results[e.results.length - 1].isFinal) {
//         const final = interim.trim();
//         if (!final) return;

//         setInterimTranscript("");
//         addMessage("user", final);
//         setCallState("thinking");
//         wasInterruptedRef.current = false;

//         try {
//           const reply = await askEnglishTutor(historyRef.current, final, selectedVoiceId);
//           historyRef.current = [
//             ...historyRef.current,
//             { role: "user", content: final },
//             { role: "assistant", content: reply },
//           ];
//           addMessage("ai", reply);
//           updateConfidence(reply);
//           setCallState("speaking");
//           setIsAISpeaking(true);

//           speakText(
//             reply,
//             selectedProfile,
//             () => setIsAISpeaking(true),
//             () => {
//               setIsAISpeaking(false);
//               if (!wasInterruptedRef.current) {
//                 setCallState("active");
//                 setTimeout(() => startListeningRef.current(), 500);
//               }
//             }
//           );
//         } catch {
//           const fallback = "Koi baat nahi! Connection me thoda issue hai. Dobara try karo!";
//           addMessage("ai", fallback);
//           speakText(fallback, selectedProfile, undefined, () => {
//             setIsAISpeaking(false);
//             setCallState("active");
//           });
//         }
//       }
//     };

//     rec.onerror = (e: SpeechRecognitionErrorEvent) => {
//       setIsListening(false);
//       if (e.error !== "no-speech" && e.error !== "aborted") {
//         setError(`Mic issue: ${e.error}. Please allow microphone access.`);
//       }
//       if (callState !== "idle") setCallState("active");
//     };

//     try { rec.start(); } catch (err) { console.warn(err); }
//   }, [selectedVoiceId, selectedProfile, callState, addMessage, updateConfidence]);

//   // Keep ref in sync so callbacks can call latest version
//   useEffect(() => { startListeningRef.current = startListening; }, [startListening]);

//   // ── Start Session ──────────────────────────────────────────────────────────
//   const handleStart = useCallback(() => {
//     setError(null);
//     setMessages([]);
//     setConfidence(0);
//     historyRef.current = [];
//     wasInterruptedRef.current = false;
//     setCallState("connecting");

//     setTimeout(() => {
//       setCallState("active");
//       const greetings: Record<string, string> = {
//         priya: "Hello! Main Priya hoon, tumhari English tutor! Koi baat nahi agar galti ho, hum saath seekhenge! Bolo kuch bhi — Hindi ya English!",
//         riya: "Hey! I am Riya! Yaar, don't worry about mistakes at all. Just speak — main tumhe help karungi! Kuch bhi bolo!",
//         arjun: "Kya haal hai bhai! Main Arjun hoon. Aaj hum English speaking practice karenge. No stress, just speak freely!",
//         emma: "Hello there! I'm Emma, your English tutor. Feel completely free to mix Hindi and English — we'll build your confidence together!",
//         oliver: "Good day! I'm Oliver. Please don't worry about making mistakes — that's how we learn. Just speak naturally!",
//         sarah: "Hi! I'm Sarah! You can speak Hinglish with me anytime — I'll help you express yourself in English confidently!",
//       };
//       const greeting = greetings[selectedVoiceId] || greetings.priya;
//       addMessage("ai", greeting);
//       speakText(greeting, selectedProfile, undefined, () => {
//         setCallState("active");
//         setTimeout(() => startListeningRef.current(), 400);
//       });
//     }, 700);
//   }, [selectedVoiceId, selectedProfile, addMessage]);

//   // ── End Session ────────────────────────────────────────────────────────────
//   const handleEnd = useCallback(() => {
//     window.speechSynthesis.cancel();
//     setIsAISpeaking(false);
//     try { recognitionRef.current?.stop(); } catch { /* ignore */ }
//     setCallState("idle");
//     setInterimTranscript("");
//     setIsListening(false);
//     wasInterruptedRef.current = false;
//   }, []);

//   // ── Mic Toggle ─────────────────────────────────────────────────────────────
//   const handleMicToggle = useCallback(() => {
//     if (callState === "speaking") {
//       interruptAI();
//       setTimeout(() => startListeningRef.current(), 200);
//     } else if (isListening) {
//       try { recognitionRef.current?.stop(); } catch { /* ignore */ }
//     } else if (callState === "active") {
//       startListeningRef.current();
//     }
//   }, [callState, isListening, interruptAI]);

//   useEffect(() => () => handleEnd(), [handleEnd]);

//   // ── Status helpers ─────────────────────────────────────────────────────────
//   const statusConfig = {
//     connecting: { text: "Connecting…", color: "#94a3b8" },
//     thinking: { text: `${selectedProfile.name} is thinking…`, color: "#38bdf8" },
//     speaking: { text: `${selectedProfile.name} is speaking — tap mic to interrupt`, color: selectedProfile.color },
//     active: {
//       text: isListening ? "Listening… bolte raho!" : "Tap mic to speak 🎙️",
//       color: isListening ? "#f87171" : "#34d399",
//     },
//     idle: { text: "Start your session", color: "#64748b" },
//   }[callState] ?? { text: "", color: "#64748b" };

//   // ─── Render ────────────────────────────────────────────────────────────────
//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

//         .talk-root * { box-sizing: border-box; }
//         .talk-root { font-family: 'Nunito', system-ui, sans-serif; }

//         @keyframes fadeSlideUp {
//           from { opacity: 0; transform: translateY(10px); }
//           to   { opacity: 1; transform: translateY(0); }
//         }
//         @keyframes waveBar {
//           from { transform: scaleY(0.3); opacity: 0.4; }
//           to   { transform: scaleY(1);   opacity: 1; }
//         }
//         @keyframes typingDot {
//           0%,80%,100% { transform: scale(0.5); opacity: 0.4; }
//           40%          { transform: scale(1);   opacity: 1; }
//         }
//         @keyframes micPulse {
//           0%   { box-shadow: 0 0 0 0 rgba(248,113,113,0.5); }
//           70%  { box-shadow: 0 0 0 18px rgba(248,113,113,0); }
//           100% { box-shadow: 0 0 0 0 rgba(248,113,113,0); }
//         }
//         @keyframes connectSpin {
//           from { transform: rotate(0deg); }
//           to   { transform: rotate(360deg); }
//         }
//         @keyframes shimmer {
//           0%   { background-position: -200% center; }
//           100% { background-position:  200% center; }
//         }

//         .mic-listening { animation: micPulse 1.4s ease-in-out infinite; }
//         .connect-spin  { animation: connectSpin 1s linear infinite; }

//         ::-webkit-scrollbar { width: 0; }

//         .voice-grid {
//           display: grid;
//           grid-template-columns: repeat(3, 1fr);
//           gap: 8px;
//         }

//         @media (min-width: 480px) {
//           .voice-grid { grid-template-columns: repeat(6, 1fr); }
//         }
//       `}</style>

//       <div
//         className="talk-root flex flex-col"
//         style={{
//           minHeight: "100dvh",
//           maxHeight: "100dvh",
//           background: "linear-gradient(160deg, #08050f 0%, #0c0818 40%, #060d1a 100%)",
//           position: "relative",
//           overflow: "hidden",
//         }}
//       >
//         {/* ── Background texture ── */}
//         <div
//           style={{
//             position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0,
//             backgroundImage: `
//               radial-gradient(ellipse at 20% 10%, ${selectedProfile.color}18 0%, transparent 50%),
//               radial-gradient(ellipse at 80% 90%, #38bdf820 0%, transparent 50%)
//             `,
//             transition: "background-image 0.6s ease",
//           }}
//         />

//         {/* ════════ HEADER ════════ */}
//         <div
//           className="flex-shrink-0 flex items-center justify-between px-4 py-3 relative z-10"
//           style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
//         >
//           {/* Left: tutor info */}
//           <div className="flex items-center gap-2.5">
//             <div
//               className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
//               style={{ background: `${selectedProfile.color}22`, border: `1.5px solid ${selectedProfile.color}50` }}
//             >
//               {selectedProfile.emoji}
//             </div>
//             <div>
//               <p className="text-white font-bold text-sm leading-none">{selectedProfile.name}</p>
//               <p className="text-[10px] leading-none mt-0.5" style={{ color: selectedProfile.color }}>
//                 {selectedProfile.flag} {selectedProfile.subtitle}
//               </p>
//             </div>
//           </div>

//           {/* Right: timer + voice button */}
//           <div className="flex items-center gap-2">
//             {isCallActive && (
//               <div
//                 className="px-3 py-1 rounded-full font-mono text-xs"
//                 style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.5)" }}
//               >
//                 {formatTime(duration)}
//               </div>
//             )}
//             <button
//               onClick={() => !isCallActive && setShowVoicePicker((v) => !v)}
//               className="px-3 py-1.5 rounded-xl text-xs font-bold transition-all active:scale-95"
//               style={{
//                 background: showVoicePicker
//                   ? `${selectedProfile.color}30`
//                   : "rgba(255,255,255,0.07)",
//                 border: `1px solid ${showVoicePicker ? selectedProfile.color : "rgba(255,255,255,0.1)"}`,
//                 color: showVoicePicker ? selectedProfile.color : "rgba(255,255,255,0.6)",
//                 cursor: isCallActive ? "not-allowed" : "pointer",
//                 opacity: isCallActive ? 0.5 : 1,
//               }}
//             >
//               🎙️ Voice
//             </button>
//           </div>
//         </div>

//         {/* ════════ VOICE PICKER ════════ */}
//         {showVoicePicker && (
//           <div
//             className="flex-shrink-0 px-4 py-3 relative z-10"
//             style={{
//               background: "rgba(0,0,0,0.4)",
//               borderBottom: "1px solid rgba(255,255,255,0.06)",
//               backdropFilter: "blur(10px)",
//               animation: "fadeSlideUp 0.2s ease-out",
//             }}
//           >
//             <p className="text-[11px] font-bold text-white/40 uppercase tracking-widest mb-2.5">
//               Choose your tutor voice
//             </p>
//             <div className="voice-grid">
//               {VOICE_PROFILES.map((profile) => (
//                 <VoiceCard
//                   key={profile.id}
//                   profile={profile}
//                   selected={selectedVoiceId === profile.id}
//                   onSelect={() => {
//                     setSelectedVoiceId(profile.id);
//                     setShowVoicePicker(false);
//                   }}
//                   disabled={isCallActive}
//                 />
//               ))}
//             </div>
//             <p className="text-[10px] text-white/20 text-center mt-2">
//               Voice selection is available only before starting session
//             </p>
//           </div>
//         )}

//         {/* ════════ CHAT AREA ════════ */}
//         <div
//           ref={chatContainerRef}
//           className="flex-1 overflow-y-auto px-4 py-4 relative z-10"
//           style={{ display: "flex", flexDirection: "column", gap: "12px" }}
//         >
//           {/* ── Empty state (idle) ── */}
//           {messages.length === 0 && callState === "idle" && (
//             <div
//               className="flex-1 flex flex-col items-center justify-center text-center py-10 gap-4"
//               style={{ animation: "fadeSlideUp 0.4s ease-out" }}
//             >
//               <div
//                 className="w-20 h-20 rounded-3xl flex items-center justify-center text-4xl"
//                 style={{
//                   background: `linear-gradient(135deg, ${selectedProfile.color}25, ${selectedProfile.color}10)`,
//                   border: `2px solid ${selectedProfile.color}40`,
//                   boxShadow: `0 0 40px ${selectedProfile.color}20`,
//                 }}
//               >
//                 {selectedProfile.emoji}
//               </div>

//               <div>
//                 <h2 className="text-white text-xl font-extrabold">{selectedProfile.name}</h2>
//                 <p className="text-sm mt-1" style={{ color: selectedProfile.color }}>
//                   {selectedProfile.flag} {selectedProfile.subtitle}
//                 </p>
//               </div>

//               <div
//                 className="rounded-2xl px-5 py-4 max-w-xs text-center"
//                 style={{
//                   background: "rgba(255,255,255,0.04)",
//                   border: "1px solid rgba(255,255,255,0.08)",
//                 }}
//               >
//                 <p className="text-white/70 text-sm leading-relaxed">
//                   Hinglish mein baat karo, main English seekhne mein help karunga! 🗣️
//                 </p>
//                 <p className="text-white/40 text-xs mt-2">
//                   Mistakes are okay — that's how we learn!
//                 </p>
//               </div>

//               <div className="flex flex-wrap justify-center gap-2">
//                 {[
//                   "I want to learn English",
//                   "Mujhe English bolna hai",
//                   "Tell me about yourself",
//                 ].map((suggestion) => (
//                   <div
//                     key={suggestion}
//                     className="px-3 py-1.5 rounded-full text-xs"
//                     style={{
//                       background: `${selectedProfile.color}15`,
//                       border: `1px solid ${selectedProfile.color}30`,
//                       color: selectedProfile.color,
//                     }}
//                   >
//                     "{suggestion}"
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* ── Connecting state ── */}
//           {callState === "connecting" && (
//             <div className="flex-1 flex items-center justify-center">
//               <div className="flex flex-col items-center gap-3">
//                 <div
//                   className="w-10 h-10 rounded-full connect-spin"
//                   style={{ border: `3px solid ${selectedProfile.color}30`, borderTopColor: selectedProfile.color }}
//                 />
//                 <p className="text-sm" style={{ color: selectedProfile.color }}>
//                   {selectedProfile.name} aa rahi/raha hai…
//                 </p>
//               </div>
//             </div>
//           )}

//           {/* ── Messages ── */}
//           {messages.map((msg, idx) => (
//             <MessageBubble
//               key={msg.id}
//               message={msg}
//               isLatest={idx === messages.length - 1 && msg.role === "ai"}
//               aiColor={selectedProfile.color}
//             />
//           ))}

//           {/* ── Thinking indicator ── */}
//           {callState === "thinking" && (
//             <TypingIndicator color={selectedProfile.color} />
//           )}

//           {/* ── Interim (live) transcript ── */}
//           {interimTranscript && (
//             <div
//               className="flex gap-2 justify-end items-end"
//               style={{ animation: "fadeSlideUp 0.15s ease-out" }}
//             >
//               <div
//                 className="px-4 py-2.5 text-sm italic max-w-[76%] rounded-2xl rounded-br-sm"
//                 style={{
//                   background: "rgba(255,255,255,0.06)",
//                   border: "1px dashed rgba(255,255,255,0.15)",
//                   color: "rgba(255,255,255,0.5)",
//                 }}
//               >
//                 {interimTranscript}
//                 <span className="inline-block w-1 h-3 ml-1 rounded-sm align-middle animate-pulse"
//                   style={{ background: "rgba(255,255,255,0.4)" }} />
//               </div>
//               <div className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-[9px] font-black mb-4"
//                 style={{ background: "linear-gradient(135deg, #334155, #1e293b)" }}>
//                 Me
//               </div>
//             </div>
//           )}

//           <div ref={chatEndRef} className="h-1" />
//         </div>

//         {/* ════════ BOTTOM PANEL ════════ */}
//         <div
//           className="flex-shrink-0 relative z-10"
//           style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
//         >
//           {/* Confidence bar */}
//           {confidence > 0 && (
//             <div className="px-4 pt-3">
//               <div className="flex items-center justify-between mb-1.5">
//                 <span className="text-[10px] font-bold" style={{ color: "rgba(255,255,255,0.3)" }}>
//                   Speaking Confidence
//                 </span>
//                 <span className="text-[10px] font-bold" style={{ color: selectedProfile.color }}>
//                   {confidence}%
//                 </span>
//               </div>
//               <div
//                 className="w-full rounded-full overflow-hidden"
//                 style={{ height: "3px", background: "rgba(255,255,255,0.08)" }}
//               >
//                 <div
//                   className="h-full rounded-full transition-all duration-700"
//                   style={{
//                     width: `${confidence}%`,
//                     background: `linear-gradient(90deg, ${selectedProfile.color}, ${selectedProfile.color}aa)`,
//                   }}
//                 />
//               </div>
//             </div>
//           )}

//           {/* Status + Wave */}
//           <div className="px-4 py-3 flex items-center justify-between">
//             <p
//               className="text-xs font-semibold transition-all duration-300"
//               style={{ color: statusConfig.color }}
//             >
//               {statusConfig.text}
//             </p>
//             <SoundWave
//               active={isListening || callState === "speaking"}
//               color={isListening ? "#f87171" : selectedProfile.color}
//             />
//           </div>

//           {/* Error */}
//           {error && (
//             <div
//               className="mx-4 mb-2 px-3 py-2 rounded-xl flex items-center justify-between text-xs"
//               style={{
//                 background: "rgba(239,68,68,0.1)",
//                 border: "1px solid rgba(239,68,68,0.25)",
//                 color: "#fca5a5",
//               }}
//             >
//               <span>{error}</span>
//               <button onClick={() => setError(null)} className="ml-2 opacity-60 hover:opacity-100">✕</button>
//             </div>
//           )}

//           {/* Controls */}
//           <div className="flex items-center justify-center gap-5 px-4 pb-6 pt-1">
//             {callState === "idle" ? (
//               /* ── Start button ── */
//               <button
//                 onClick={handleStart}
//                 className="flex items-center gap-2.5 px-8 py-4 rounded-2xl text-white font-extrabold text-base transition-all duration-200 active:scale-95"
//                 style={{
//                   background: `linear-gradient(135deg, ${selectedProfile.color}, ${selectedProfile.color}bb)`,
//                   boxShadow: `0 8px 30px ${selectedProfile.color}50`,
//                   letterSpacing: "0.01em",
//                 }}
//               >
//                 <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
//                   <path d="M8 5v14l11-7z" />
//                 </svg>
//                 Start Session
//               </button>
//             ) : (
//               <>
//                 {/* ── Mic button ── */}
//                 <button
//                   onClick={handleMicToggle}
//                   disabled={callState === "thinking" || callState === "connecting"}
//                   className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-200 active:scale-90 ${isListening ? "mic-listening" : ""}`}
//                   style={{
//                     background: isListening
//                       ? "linear-gradient(135deg, #ef4444, #f87171)"
//                       : callState === "speaking"
//                         ? "linear-gradient(135deg, #7c3aed, #a855f7)"
//                         : "rgba(255,255,255,0.08)",
//                     border: isListening
//                       ? "2px solid #fca5a5"
//                       : callState === "speaking"
//                         ? `2px solid ${selectedProfile.color}60`
//                         : "1.5px solid rgba(255,255,255,0.12)",
//                     cursor: callState === "thinking" ? "not-allowed" : "pointer",
//                     opacity: callState === "thinking" || callState === "connecting" ? 0.45 : 1,
//                     boxShadow: isListening ? "0 0 30px rgba(239,68,68,0.4)" : "0 4px 20px rgba(0,0,0,0.3)",
//                   }}
//                 >
//                   {isListening ? (
//                     /* Stop/recording icon */
//                     <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
//                       <rect x="6" y="6" width="12" height="12" rx="2" />
//                     </svg>
//                   ) : callState === "speaking" ? (
//                     /* Interrupt / hand icon */
//                     <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                       <line x1="8" y1="6" x2="8" y2="12" strokeLinecap="round" />
//                       <line x1="12" y1="4" x2="12" y2="12" strokeLinecap="round" />
//                       <line x1="16" y1="7" x2="16" y2="12" strokeLinecap="round" />
//                       <path d="M8 12 C8 14 9 16 12 16 C15 16 16 14 16 12" strokeLinecap="round" />
//                     </svg>
//                   ) : (
//                     /* Mic icon */
//                     <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="2">
//                       <rect x="9" y="2" width="6" height="11" rx="3" fill="rgba(255,255,255,0.15)" />
//                       <path d="M5 10v2a7 7 0 0014 0v-2" strokeLinecap="round" />
//                       <line x1="12" y1="19" x2="12" y2="22" strokeLinecap="round" />
//                       <line x1="8" y1="22" x2="16" y2="22" strokeLinecap="round" />
//                     </svg>
//                   )}
//                 </button>

//                 {/* ── End button ── */}
//                 <button
//                   onClick={handleEnd}
//                   className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold transition-all active:scale-95"
//                   style={{
//                     background: "rgba(239,68,68,0.1)",
//                     border: "1.5px solid rgba(239,68,68,0.3)",
//                     color: "#fca5a5",
//                   }}
//                 >
//                   <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
//                     <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.27-.27.67-.36 1-.2 1.1.4 2.3.6 3.6.6.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.29 21 3 13.71 3 4.5c0-.55.45-1 1-1H8c.55 0 1 .45 1 1 0 1.3.2 2.5.6 3.6.1.33.02.73-.2 1L6.6 10.8z" transform="rotate(135 12 12)" />
//                   </svg>
//                   End
//                 </button>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };
import React, { useEffect, useRef, useState, useCallback } from "react";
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

declare global {
  interface Window {
    SpeechRecognition: { new(): SpeechRecognition };
    webkitSpeechRecognition: { new(): SpeechRecognition };
  }
}

type CallState = "idle" | "connecting" | "active" | "thinking" | "speaking";

// ─── Static Voice Profiles (22 voices across languages) ──────────────────────
interface VoiceProfile {
  id: string;
  name: string;
  subtitle: string;
  lang: string;
  flag: string;
  emoji: string;
  accent: string;
  rate: number;
  pitch: number;
  voiceKeywords: string[];
  greeting: string;
}

const VOICE_PROFILES: VoiceProfile[] = [
  // ── Indian voices (1-6) ───────────────────────────────────────────────────
  {
    id: "priya",
    name: "Priya",
    subtitle: "Hindi Teacher",
    lang: "hi-IN",
    flag: "🇮🇳",
    emoji: "👩‍🏫",
    accent: "Hindi",
    rate: 0.88,
    pitch: 1.1,
    voiceKeywords: ["Google हिन्दी", "Lekha", "hi-IN", "Hindi"],
    greeting: "Namaste! Main Priya hoon, tumhari English tutor! Koi baat nahi agar galti ho — hum saath seekhenge! Bolo kuch bhi, Hindi ya English mein!",
  },
  {
    id: "riya",
    name: "Riya",
    subtitle: "Cool Bestie",
    lang: "en-IN",
    flag: "🇮🇳",
    emoji: "👩‍💼",
    accent: "Indian EN",
    rate: 0.92,
    pitch: 1.05,
    voiceKeywords: ["Neerja", "en-IN", "Rishi", "Google हिन्दी"],
    greeting: "Hey yaar! Main Riya hoon! Don't worry about mistakes at all — just speak freely, main tumhe guide karungi!",
  },
  {
    id: "arjun",
    name: "Arjun",
    subtitle: "Motivating Bhai",
    lang: "en-IN",
    flag: "🇮🇳",
    emoji: "👨‍💻",
    accent: "Indian EN",
    rate: 0.9,
    pitch: 0.95,
    voiceKeywords: ["Rishi", "en-IN", "Google हिन्दी"],
    greeting: "Kya haal hai bhai! Main Arjun hoon. Aaj hum English speaking practice karenge — no stress, just speak freely!",
  },
  {
    id: "kavya",
    name: "Kavya",
    subtitle: "Tamil Vibes",
    lang: "ta-IN",
    flag: "🇮🇳",
    emoji: "👩‍🎨",
    accent: "Tamil",
    rate: 0.87,
    pitch: 1.08,
    voiceKeywords: ["ta-IN", "Lekha", "hi-IN"],
    greeting: "Vanakkam! I am Kavya! Let's practice English together — mistakes are totally okay, we learn from them!",
  },
  {
    id: "dev",
    name: "Dev",
    subtitle: "Desi Mentor",
    lang: "en-IN",
    flag: "🇮🇳",
    emoji: "🧑‍🏫",
    accent: "Indian EN",
    rate: 0.86,
    pitch: 0.9,
    voiceKeywords: ["Rishi", "en-IN"],
    greeting: "Hello! Main Dev hoon — aapka English mentor! Aaj hum step by step practice karenge. Koi bhi sentence bolna start karo!",
  },
  {
    id: "ananya",
    name: "Ananya",
    subtitle: "Energetic Didi",
    lang: "hi-IN",
    flag: "🇮🇳",
    emoji: "🧕",
    accent: "Hindi",
    rate: 0.9,
    pitch: 1.15,
    voiceKeywords: ["Google हिन्दी", "hi-IN", "Lekha"],
    greeting: "Arre wah! Aap English seekhne aaye! Main Ananya hoon. Mujhe bohot khushi hogi tumhari help karne mein — chalo shuru karte hain!",
  },

  // ── British voices (7-9) ──────────────────────────────────────────────────
  {
    id: "emma",
    name: "Emma",
    subtitle: "British Teacher",
    lang: "en-GB",
    flag: "🇬🇧",
    emoji: "👩‍🎓",
    accent: "British",
    rate: 0.88,
    pitch: 1.08,
    voiceKeywords: ["Google UK English Female", "Serena", "Moira", "en-GB"],
    greeting: "Hello there! I'm Emma, your English tutor. Please feel completely free — mix Hindi and English anytime you like, we'll build your confidence together!",
  },
  {
    id: "oliver",
    name: "Oliver",
    subtitle: "Calm Guide",
    lang: "en-GB",
    flag: "🇬🇧",
    emoji: "👨‍🏫",
    accent: "British",
    rate: 0.86,
    pitch: 0.92,
    voiceKeywords: ["Google UK English Male", "Daniel", "en-GB"],
    greeting: "Good day! I'm Oliver. Please don't worry about making mistakes at all — that's precisely how we learn. Just speak naturally and I'll guide you!",
  },
  {
    id: "charlotte",
    name: "Charlotte",
    subtitle: "Posh Tutor",
    lang: "en-GB",
    flag: "🇬🇧",
    emoji: "👸",
    accent: "British",
    rate: 0.85,
    pitch: 1.12,
    voiceKeywords: ["Serena", "Google UK English Female", "en-GB"],
    greeting: "Hello, lovely! I'm Charlotte. I absolutely adore teaching English — and I promise, every mistake is just a learning opportunity. Shall we begin?",
  },

  // ── American voices (10-12) ───────────────────────────────────────────────
  {
    id: "sarah",
    name: "Sarah",
    subtitle: "US English Pro",
    lang: "en-US",
    flag: "🇺🇸",
    emoji: "👩‍🔬",
    accent: "American",
    rate: 0.9,
    pitch: 1.05,
    voiceKeywords: ["Samantha", "Google US English", "en-US", "Aria"],
    greeting: "Hi there! I'm Sarah! You can totally speak Hinglish with me — I'll help you express yourself in English with full confidence!",
  },
  {
    id: "hindi-default",
    name: "Pooja",
    subtitle: "Hindi Default",
    lang: "hi-IN",
    flag: "🇮🇳",
    emoji: "🧑‍💻",
    accent: "Hindi",
    rate: 0.88,
    pitch: 1.0,
    voiceKeywords: ["Google हिन्दी", "hi-IN", "Lekha", "Hindi"],
    greeting: "Namaste! Main Pooja hoon — aapki default Hindi tutor! Koi pressure nahi, bas bolna start karo. Main hamesha saath hoon!",
  },
  {
    id: "alex",
    name: "Alex",
    subtitle: "Friendly Coach",
    lang: "en-US",
    flag: "🇺🇸",
    emoji: "🧑‍🎤",
    accent: "American",
    rate: 0.92,
    pitch: 0.98,
    voiceKeywords: ["Alex", "Google US English", "en-US"],
    greeting: "Hey! I'm Alex, your speaking coach! Whether you speak Hindi or English or Hinglish — I got you. Let's practice together!",
  },

  // ── Australian voices (13-14) ─────────────────────────────────────────────
  {
    id: "zoe",
    name: "Zoe",
    subtitle: "Aussie Vibe",
    lang: "en-AU",
    flag: "🇦🇺",
    emoji: "🏄‍♀️",
    accent: "Australian",
    rate: 0.9,
    pitch: 1.06,
    voiceKeywords: ["Karen", "Google Australian English", "en-AU"],
    greeting: "G'day! I'm Zoe from Australia! Don't stress about mistakes — we'll have a ripper time learning English together, mate!",
  },
  {
    id: "liam",
    name: "Liam",
    subtitle: "Chill Mate",
    lang: "en-AU",
    flag: "🇦🇺",
    emoji: "🧢",
    accent: "Australian",
    rate: 0.88,
    pitch: 0.93,
    voiceKeywords: ["Lee", "Google Australian English", "en-AU"],
    greeting: "Hey there! Liam here from Down Under! We'll take it nice and easy — just speak whatever comes naturally and I'll help you out!",
  },

  // ── European voices (15-18) ───────────────────────────────────────────────
  {
    id: "sofia",
    name: "Sofia",
    subtitle: "Spanish Flair",
    lang: "es-ES",
    flag: "🇪🇸",
    emoji: "💃",
    accent: "Spanish",
    rate: 0.88,
    pitch: 1.1,
    voiceKeywords: ["Monica", "Paulina", "es-ES", "es-MX"],
    greeting: "¡Hola! I'm Sofia! Don't worry about grammar rules at first — just express yourself, and I'll gently correct you with love!",
  },
  {
    id: "pierre",
    name: "Pierre",
    subtitle: "French Touch",
    lang: "fr-FR",
    flag: "🇫🇷",
    emoji: "🎨",
    accent: "French",
    rate: 0.86,
    pitch: 0.96,
    voiceKeywords: ["Thomas", "Amelie", "fr-FR"],
    greeting: "Bonjour! I am Pierre. Speaking with an accent is charming — never something to be ashamed of. Let's practise English with flair!",
  },
  {
    id: "anna",
    name: "Anna",
    subtitle: "German Precision",
    lang: "de-DE",
    flag: "🇩🇪",
    emoji: "🔬",
    accent: "German",
    rate: 0.85,
    pitch: 1.03,
    voiceKeywords: ["Anna", "Petra", "de-DE"],
    greeting: "Hallo! I am Anna. I will help you learn English in a very structured way — but also fun! Mistakes are just data we learn from!",
  },
  {
    id: "giulia",
    name: "Giulia",
    subtitle: "Italian Warmth",
    lang: "it-IT",
    flag: "🇮🇹",
    emoji: "🍕",
    accent: "Italian",
    rate: 0.88,
    pitch: 1.08,
    voiceKeywords: ["Alice", "it-IT"],
    greeting: "Ciao! I'm Giulia! Speaking English is like cooking pasta — you need practice and passion! Let's begin, no judgment here!",
  },

  // ── Asian voices (19-22) ──────────────────────────────────────────────────
  {
    id: "yuki",
    name: "Yuki",
    subtitle: "Japanese Style",
    lang: "ja-JP",
    flag: "🇯🇵",
    emoji: "🌸",
    accent: "Japanese",
    rate: 0.85,
    pitch: 1.1,
    voiceKeywords: ["Kyoko", "Otoya", "ja-JP"],
    greeting: "Konnichiwa! I am Yuki! Learning English takes patience and kindness — I will always encourage you, no matter how small the step!",
  },
  {
    id: "ming",
    name: "Ming",
    subtitle: "Mandarin Vibes",
    lang: "zh-CN",
    flag: "🇨🇳",
    emoji: "🐉",
    accent: "Mandarin",
    rate: 0.86,
    pitch: 1.05,
    voiceKeywords: ["Tingting", "zh-CN", "Sinji"],
    greeting: "Nǐ hǎo! I'm Ming! Every language learner starts from zero — I'm here to help you grow step by step with patience!",
  },
  {
    id: "soo",
    name: "Soo",
    subtitle: "Korean Cool",
    lang: "ko-KR",
    flag: "🇰🇷",
    emoji: "🎵",
    accent: "Korean",
    rate: 0.88,
    pitch: 1.07,
    voiceKeywords: ["Yuna", "ko-KR"],
    greeting: "Annyeong! I'm Soo! K-drama style — I'll be your most supportive English tutor ever! Let's make learning fun!",
  },
  {
    id: "fatima",
    name: "Fatima",
    subtitle: "Arabic Grace",
    lang: "ar-SA",
    flag: "🇸🇦",
    emoji: "🌙",
    accent: "Arabic",
    rate: 0.85,
    pitch: 1.02,
    voiceKeywords: ["Maged", "Tarik", "ar-SA", "ar-001"],
    greeting: "Ahlan wa sahlan! I'm Fatima. Every word you speak in English is a step forward — I'm here to walk that path with you!",
  },
];

// Default = index 10 (Pooja, Hindi)
const DEFAULT_VOICE_INDEX = 10;

// ─── Accent color map ─────────────────────────────────────────────────────────
const ACCENT_COLORS: Record<string, string> = {
  Hindi: "#f472b6",
  "Indian EN": "#a78bfa",
  Tamil: "#fb923c",
  British: "#34d399",
  American: "#38bdf8",
  Australian: "#fbbf24",
  Spanish: "#f87171",
  French: "#818cf8",
  German: "#6ee7b7",
  Italian: "#fdba74",
  Japanese: "#f9a8d4",
  Mandarin: "#fcd34d",
  Korean: "#86efac",
  Arabic: "#c084fc",
};

const getColor = (profile: VoiceProfile) => ACCENT_COLORS[profile.accent] ?? "#94a3b8";

// ─── API ──────────────────────────────────────────────────────────────────────
const askEnglishTutor = async (
  history: { role: "user" | "assistant"; content: string }[],
  userMessage: string,
  profile: VoiceProfile
): Promise<string> => {
  const isHindiVoice = profile.lang === "hi-IN";

  const systemPrompt = `You are ${profile.name}, a warm and super friendly English tutor for students.

YOUR PERSONALITY:
- You are like a close friend who motivates and supports
- You use the student's native language naturally to make them comfortable
- NEVER make students feel embarrassed about mistakes
- Celebrate every attempt with genuine excitement
- For Indian voices use expressions: "Arre wah!", "Ekdam sahi!", "Shabash!"

LANGUAGE RULES:
${isHindiVoice
      ? `- Respond MOSTLY in Hindi/Hinglish with English mixed in
- Example: "Arre wah! Bohot acha bola! Ab 'I am going' ko thoda aur practice karte hain"`
      : `- Respond in simple English; for Indian-accent voices occasionally use Hindi/Hinglish
- Example: "Very good! Your sentence was almost perfect! Just say 'I went' instead of 'I go'"`
    }

TEACHING STYLE:
1. ALWAYS acknowledge what user said first (never ignore it)
2. Find what was GOOD before correcting
3. Give ONE correction at a time max
4. Show CORRECT version clearly: 'Say this: "I went to school"'
5. Keep responses SHORT — 2-3 sentences max
6. End with encouragement or a simple follow-up question
7. If user speaks their native language, gently guide them to repeat in English

NEVER:
- Never use markdown, asterisks, or bullet points
- Never say "As an AI" or "I am a language model"
- Never give long lectures
- Never correct more than one thing at a time`;

  const res = await fetch(`${BASE_URL}/claude/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 200,
      system: systemPrompt,
      messages: [...history, { role: "user", content: userMessage }],
    }),
  });

  if (!res.ok) throw new Error(`API error ${res.status}`);
  const data = await res.json();
  return (
    data?.data?.content?.find((b: { type: string }) => b.type === "text")?.text ??
    "Koi baat nahi! Dobara try karo, main hoon na!"
  );
};

// ─── TTS Helper ───────────────────────────────────────────────────────────────
const speakText = (
  text: string,
  profile: VoiceProfile,
  onStart?: () => void,
  onEnd?: () => void
) => {
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = profile.lang;
  utter.rate = profile.rate;
  utter.pitch = profile.pitch;
  utter.volume = 1;

  const pickVoiceAndSpeak = () => {
    const voices = window.speechSynthesis.getVoices();
    let chosen: SpeechSynthesisVoice | undefined;
    for (const kw of profile.voiceKeywords) {
      chosen = voices.find((v) => v.name.includes(kw) || v.lang === kw || v.lang.startsWith(kw));
      if (chosen) break;
    }
    if (!chosen) chosen = voices.find((v) => v.lang.startsWith(profile.lang.slice(0, 2)));
    if (chosen) utter.voice = chosen;
    if (onStart) utter.onstart = onStart;
    if (onEnd) utter.onend = onEnd;
    window.speechSynthesis.speak(utter);
  };

  if (window.speechSynthesis.getVoices().length > 0) {
    pickVoiceAndSpeak();
  } else {
    window.speechSynthesis.onvoiceschanged = pickVoiceAndSpeak;
  }
};

// ─── Sound Wave ───────────────────────────────────────────────────────────────
const SoundWave: React.FC<{ active: boolean; color: string }> = ({ active, color }) => (
  <div className="flex items-end justify-center gap-[2px] h-6">
    {[0.4, 0.65, 1, 0.8, 0.55, 0.9, 0.45, 0.75, 1, 0.6].map((h, i) => (
      <div
        key={i}
        className={`w-[3px] rounded-full transition-all duration-150 ${active ? "opacity-90" : "opacity-20"}`}
        style={{
          background: color,
          height: active ? `${h * 22}px` : "3px",
          animation: active ? `waveBar 0.6s ease-in-out ${i * 0.06}s infinite alternate` : "none",
        }}
      />
    ))}
  </div>
);

// ─── Message Bubble ───────────────────────────────────────────────────────────
const MessageBubble: React.FC<{
  message: Message;
  isLatest: boolean;
  profile: VoiceProfile;
}> = ({ message, isLatest, profile }) => {
  const isAI = message.role === "ai";
  const color = getColor(profile);
  const time = message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <div
      className={`flex gap-2 items-end animate-[fadeSlideUp_0.25s_ease-out] ${isAI ? "flex-row" : "flex-row-reverse"}`}
    >
      {/* Avatar */}
      <div
        className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-black mb-4 text-white"
        style={{
          background: isAI
            ? `linear-gradient(135deg, ${color}, ${color}99)`
            : "linear-gradient(135deg, #334155, #1e293b)",
          boxShadow: isAI ? `0 2px 12px ${color}50` : "none",
        }}
      >
        {isAI ? profile.emoji.slice(0, 2) : "Me"}
      </div>

      <div className={`flex flex-col gap-1 max-w-[78%] ${isAI ? "items-start" : "items-end"}`}>
        <div
          className="px-4 py-2.5 text-sm leading-relaxed text-slate-100"
          style={{
            background: isAI ? `${color}15` : "rgba(255,255,255,0.08)",
            borderRadius: isAI ? "4px 18px 18px 18px" : "18px 4px 18px 18px",
            border: isAI
              ? `1px solid ${color}30`
              : "1px solid rgba(255,255,255,0.08)",
            borderLeft: isLatest && isAI ? `3px solid ${color}` : undefined,
          }}
        >
          {message.text}
        </div>
        <span className="text-[9px] px-1 text-white/20">{time}</span>
      </div>
    </div>
  );
};

// ─── Typing Indicator ─────────────────────────────────────────────────────────
const TypingIndicator: React.FC<{ profile: VoiceProfile }> = ({ profile }) => {
  const color = getColor(profile);
  return (
    <div className="flex gap-2 items-end animate-[fadeSlideUp_0.2s_ease-out]">
      <div
        className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs"
        style={{ background: `linear-gradient(135deg, ${color}, ${color}99)` }}
      >
        {profile.emoji.slice(0, 2)}
      </div>
      <div
        className="px-4 py-3 rounded-t-2xl rounded-br-2xl"
        style={{ background: `${color}15`, border: `1px solid ${color}30` }}
      >
        <div className="flex gap-1.5 items-center h-4">
          {[0, 0.2, 0.4].map((delay) => (
            <div
              key={delay}
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: color, animation: `typingDot 1s ease-in-out ${delay}s infinite` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── Voice Picker Modal ───────────────────────────────────────────────────────
interface VoicePickerProps {
  selectedId: string;
  onSelect: (id: string) => void;
  onClose: () => void;
  disabled: boolean;
}

const VoicePicker: React.FC<VoicePickerProps> = ({ selectedId, onSelect, onClose, disabled }) => {
  const groups = [
    { label: "🇮🇳 Indian Voices", ids: ["priya", "riya", "arjun", "kavya", "dev", "ananya"] },
    { label: "🇬🇧 British", ids: ["emma", "oliver", "charlotte"] },
    { label: "🇺🇸 American", ids: ["sarah", "hindi-default", "alex"] },
    { label: "🇦🇺 Australian", ids: ["zoe", "liam"] },
    { label: "🌍 European", ids: ["sofia", "pierre", "anna", "giulia"] },
    { label: "🌏 Asian", ids: ["yuki", "ming", "soo", "fatima"] },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center"
      style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="w-full max-w-lg rounded-t-3xl overflow-hidden animate-[slideUp_0.3s_ease-out]"
        style={{ background: "linear-gradient(180deg, #0f0a1e 0%, #08050f 100%)", maxHeight: "80dvh" }}
      >
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-white/20" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-5 pb-3 pt-1">
          <div>
            <h2 className="text-white font-extrabold text-base">Choose Your Tutor</h2>
            <p className="text-white/40 text-xs mt-0.5">22 voices across 14 languages</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center bg-white/08 text-white/50 hover:text-white/80 transition-colors text-sm"
          >
            ✕
          </button>
        </div>

        {/* Voice list */}
        <div className="overflow-y-auto px-4 pb-6" style={{ maxHeight: "60dvh" }}>
          {groups.map((group) => (
            <div key={group.label} className="mb-4">
              <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-2 px-1">
                {group.label}
              </p>
              <div className="flex flex-col gap-1.5">
                {group.ids.map((id) => {
                  const p = VOICE_PROFILES.find((v) => v.id === id)!;
                  const color = getColor(p);
                  const isSelected = selectedId === id;
                  return (
                    <button
                      key={id}
                      onClick={() => { if (!disabled) { onSelect(id); onClose(); } }}
                      disabled={disabled}
                      className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-left transition-all duration-200 active:scale-[0.98] ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                      style={{
                        background: isSelected ? `${color}18` : "rgba(255,255,255,0.03)",
                        border: `1.5px solid ${isSelected ? color : "rgba(255,255,255,0.06)"}`,
                        boxShadow: isSelected ? `0 0 20px ${color}20` : "none",
                      }}
                    >
                      {/* Emoji + info */}
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                        style={{ background: `${color}15` }}
                      >
                        {p.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-white font-bold text-sm">{p.name}</span>
                          <span className="text-[9px] px-2 py-0.5 rounded-full font-semibold" style={{ background: `${color}20`, color }}>
                            {p.accent}
                          </span>
                          {id === "hindi-default" && (
                            <span className="text-[9px] px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-400 font-semibold">
                              DEFAULT
                            </span>
                          )}
                        </div>
                        <p className="text-white/40 text-xs mt-0.5 truncate">{p.subtitle} • {p.flag} {p.lang}</p>
                      </div>
                      {/* Selected indicator */}
                      {isSelected && (
                        <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: color }}>
                          <svg className="w-3 h-3 text-black" viewBox="0 0 12 12" fill="currentColor">
                            <path d="M10 3L5 8.5 2 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                          </svg>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
export const TalkToAI: React.FC = () => {
  const chatEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const historyRef = useRef<{ role: "user" | "assistant"; content: string }[]>([]);
  const wasInterruptedRef = useRef(false);
  const startListeningRef = useRef<() => void>(() => { });

  const [selectedVoiceId, setSelectedVoiceId] = useState(VOICE_PROFILES[DEFAULT_VOICE_INDEX].id);
  const [showVoicePicker, setShowVoicePicker] = useState(false);
  const [callState, setCallState] = useState<CallState>("idle");
  const [messages, setMessages] = useState<Message[]>([]);
  const [interimTranscript, setInterimTranscript] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [, setIsAISpeaking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [duration, setDuration] = useState(0);
  const [confidence, setConfidence] = useState(0);

  const selectedProfile = VOICE_PROFILES.find((v) => v.id === selectedVoiceId)!;
  const profileColor = getColor(selectedProfile);
  const isCallActive = callState !== "idle" && callState !== "connecting";

  // ── Timer ──────────────────────────────────────────────────────────────────
  useEffect(() => {
    if (callState === "idle") { setDuration(0); return; }
    const t = setInterval(() => setDuration((d) => d + 1), 1000);
    return () => clearInterval(t);
  }, [callState]);

  const formatTime = (s: number) =>
    `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;

  // ── Auto-scroll ────────────────────────────────────────────────────────────
  useEffect(() => {
    setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
  }, [messages, interimTranscript, callState]);

  const addMessage = useCallback((role: "user" | "ai", text: string) => {
    setMessages((prev) => [...prev, { id: crypto.randomUUID(), role, text, timestamp: new Date() }]);
  }, []);

  const updateConfidence = useCallback((aiText: string) => {
    setConfidence((prev) => {
      const bump = /great|excellent|perfect|shabash|ekdam|wah/i.test(aiText) ? 7
        : /good|nice|sahi|acha/i.test(aiText) ? 4 : 2;
      return Math.min(prev + bump, 100);
    });
  }, []);

  const interruptAI = useCallback(() => {
    wasInterruptedRef.current = true;
    window.speechSynthesis.cancel();
    setIsAISpeaking(false);
    setCallState("active");
  }, []);

  // ── Start Listening ────────────────────────────────────────────────────────
  const startListening = useCallback(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { setError("Speech not supported. Please use Chrome or Edge browser."); return; }
    try { recognitionRef.current?.stop(); } catch { /* ignore */ }

    const rec = new SR();
    rec.lang = "en-IN";
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    recognitionRef.current = rec;

    rec.onstart = () => { setIsListening(true); setError(null); };
    rec.onend = () => setIsListening(false);

    rec.onresult = async (e: SpeechRecognitionEvent) => {
      const interim = Array.from(e.results).map((r) => r[0].transcript).join("");
      setInterimTranscript(interim);

      if (e.results[e.results.length - 1].isFinal) {
        const final = interim.trim();
        if (!final) return;

        setInterimTranscript("");
        addMessage("user", final);
        setCallState("thinking");
        wasInterruptedRef.current = false;

        try {
          const reply = await askEnglishTutor(historyRef.current, final, selectedProfile);
          historyRef.current = [
            ...historyRef.current,
            { role: "user", content: final },
            { role: "assistant", content: reply },
          ];
          addMessage("ai", reply);
          updateConfidence(reply);
          setCallState("speaking");
          setIsAISpeaking(true);

          speakText(reply, selectedProfile,
            () => setIsAISpeaking(true),
            () => {
              setIsAISpeaking(false);
              if (!wasInterruptedRef.current) {
                setCallState("active");
                setTimeout(() => startListeningRef.current(), 500);
              }
            }
          );
        } catch {
          const fallback = "Koi baat nahi! Connection me thoda issue hai. Dobara try karo!";
          addMessage("ai", fallback);
          speakText(fallback, selectedProfile, undefined, () => {
            setIsAISpeaking(false);
            setCallState("active");
          });
        }
      }
    };

    rec.onerror = (e: SpeechRecognitionErrorEvent) => {
      setIsListening(false);
      if (e.error !== "no-speech" && e.error !== "aborted") {
        setError(`Mic issue: ${e.error}. Please allow microphone access.`);
      }
      if (callState !== "idle") setCallState("active");
    };

    try { rec.start(); } catch (err) { console.warn(err); }
  }, [selectedProfile, callState, addMessage, updateConfidence]);

  useEffect(() => { startListeningRef.current = startListening; }, [startListening]);

  // ── Start Session ──────────────────────────────────────────────────────────
  const handleStart = useCallback(() => {
    setError(null);
    setMessages([]);
    setConfidence(0);
    historyRef.current = [];
    wasInterruptedRef.current = false;
    setCallState("connecting");

    setTimeout(() => {
      setCallState("active");
      addMessage("ai", selectedProfile.greeting);
      speakText(selectedProfile.greeting, selectedProfile, undefined, () => {
        setCallState("active");
        setTimeout(() => startListeningRef.current(), 400);
      });
    }, 700);
  }, [selectedProfile, addMessage]);

  // ── End Session ────────────────────────────────────────────────────────────
  const handleEnd = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsAISpeaking(false);
    try { recognitionRef.current?.stop(); } catch { /* ignore */ }
    setCallState("idle");
    setInterimTranscript("");
    setIsListening(false);
    wasInterruptedRef.current = false;
  }, []);

  const handleMicToggle = useCallback(() => {
    if (callState === "speaking") {
      interruptAI();
      setTimeout(() => startListeningRef.current(), 200);
    } else if (isListening) {
      try { recognitionRef.current?.stop(); } catch { /* ignore */ }
    } else if (callState === "active") {
      startListeningRef.current();
    }
  }, [callState, isListening, interruptAI]);

  useEffect(() => () => handleEnd(), [handleEnd]);

  const statusConfig = {
    connecting: { text: "Connecting…", color: "#94a3b8" },
    thinking: { text: `${selectedProfile.name} is thinking…`, color: "#38bdf8" },
    speaking: { text: `${selectedProfile.name} is speaking — tap to interrupt`, color: profileColor },
    active: {
      text: isListening ? "Listening… bolte raho! 🎤" : "Tap mic to speak",
      color: isListening ? "#f87171" : "#34d399",
    },
    idle: { text: "Choose a voice and start", color: "#64748b" },
  }[callState] ?? { text: "", color: "#64748b" };

  // ─── Render ────────────────────────────────────────────────────────────────
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500&display=swap');
        .talk-root * { box-sizing: border-box; }
        .talk-root { font-family: 'Nunito', system-ui, sans-serif; }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to   { transform: translateY(0); }
        }
        @keyframes waveBar {
          from { transform: scaleY(0.3); opacity: 0.4; }
          to   { transform: scaleY(1); opacity: 1; }
        }
        @keyframes typingDot {
          0%, 80%, 100% { transform: scale(0.5); opacity: 0.4; }
          40% { transform: scale(1); opacity: 1; }
        }
        @keyframes micPulse {
          0%   { box-shadow: 0 0 0 0 rgba(248,113,113,0.55); }
          70%  { box-shadow: 0 0 0 20px rgba(248,113,113,0); }
          100% { box-shadow: 0 0 0 0 rgba(248,113,113,0); }
        }
        @keyframes connectSpin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes orb {
          0%, 100% { transform: scale(1) translate(0, 0); }
          33% { transform: scale(1.05) translate(10px, -10px); }
          66% { transform: scale(0.97) translate(-8px, 8px); }
        }
        .mic-listening { animation: micPulse 1.4s ease-in-out infinite !important; }
        .connect-spin { animation: connectSpin 1s linear infinite; }
        ::-webkit-scrollbar { width: 0; }
      `}</style>

      <div
        className="talk-root flex flex-col"
        style={{
          minHeight: "100dvh",
          maxHeight: "100dvh",
          background: "linear-gradient(160deg, #07040f 0%, #0b0717 50%, #050b17 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* ── Ambient orbs ── */}
        <div
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            background: `radial-gradient(ellipse at 15% 10%, ${profileColor}16 0%, transparent 55%),
                         radial-gradient(ellipse at 85% 88%, #38bdf818 0%, transparent 50%)`,
            transition: "background 0.8s ease",
            animation: "orb 8s ease-in-out infinite",
          }}
        />

        {/* ════════ HEADER ════════ */}
        <div
          className="flex-shrink-0 flex items-center justify-between px-4 py-3 relative z-10"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.055)" }}
        >
          {/* Left: avatar + name */}
          <div className="flex items-center gap-3">
            <div
              className="relative w-10 h-10 rounded-2xl flex items-center justify-center text-xl flex-shrink-0"
              style={{
                background: `${profileColor}1a`,
                border: `1.5px solid ${profileColor}45`,
                boxShadow: `0 0 18px ${profileColor}20`,
              }}
            >
              {selectedProfile.emoji}
              {/* Online dot */}
              {isCallActive && (
                <div
                  className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2"
                  style={{
                    background: isListening ? "#f87171" : callState === "speaking" ? profileColor : "#34d399",
                    borderColor: "#07040f",
                  }}
                />
              )}
            </div>
            <div>
              <p className="text-white font-extrabold text-sm leading-none">{selectedProfile.name}</p>
              <p className="text-[10px] leading-none mt-0.5 font-semibold" style={{ color: profileColor }}>
                {selectedProfile.flag} {selectedProfile.subtitle}
              </p>
            </div>
          </div>

          {/* Right: timer + voice button */}
          <div className="flex items-center gap-2">
            {isCallActive && (
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/8">
                <div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: "#f87171", animation: "typingDot 1.5s ease-in-out infinite" }}
                />
                <span className="font-mono text-xs text-white/50">{formatTime(duration)}</span>
              </div>
            )}
            <button
              onClick={() => setShowVoicePicker(true)}
              disabled={isCallActive}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "rgba(255,255,255,0.65)",
              }}
            >
              <span className="text-sm">🎙️</span>
              <span>Voices</span>
              <span
                className="w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-black"
                style={{ background: profileColor, color: "black" }}
              >
                22
              </span>
            </button>
          </div>
        </div>

        {/* ════════ CHAT AREA ════════ */}
        <div
          className="flex-1 overflow-y-auto px-4 py-4 relative z-10 flex flex-col gap-3"
        >
          {/* ── Empty / idle state ── */}
          {messages.length === 0 && callState === "idle" && (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-8 gap-5 animate-[fadeSlideUp_0.4s_ease-out]">
              <div
                className="w-24 h-24 rounded-3xl flex items-center justify-center text-5xl"
                style={{
                  background: `linear-gradient(135deg, ${profileColor}22, ${profileColor}08)`,
                  border: `2px solid ${profileColor}35`,
                  boxShadow: `0 0 50px ${profileColor}18`,
                }}
              >
                {selectedProfile.emoji}
              </div>

              <div>
                <h2 className="text-white text-2xl font-black tracking-tight">{selectedProfile.name}</h2>
                <p className="text-sm mt-1 font-semibold" style={{ color: profileColor }}>
                  {selectedProfile.flag} {selectedProfile.subtitle} • {selectedProfile.accent}
                </p>
              </div>

              <div
                className="rounded-2xl px-5 py-4 max-w-xs"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <p className="text-white/65 text-sm leading-relaxed">
                  Hinglish mein baat karo — main English seekhne mein help karunga! 🗣️
                </p>
                <p className="text-white/30 text-xs mt-2">
                  Mistakes are okay — that's exactly how we learn!
                </p>
              </div>

              {/* Suggestions */}
              <div className="flex flex-wrap justify-center gap-2">
                {["I want to learn English", "Mujhe English bolna hai", "Tell me about yourself"].map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold"
                    style={{ background: `${profileColor}12`, border: `1px solid ${profileColor}25`, color: profileColor }}
                  >
                    "{s}"
                  </span>
                ))}
              </div>

              {/* Stats row */}
              <div className="flex items-center gap-4 mt-2">
                {[
                  { label: "Voices", value: "22" },
                  { label: "Languages", value: "14" },
                  { label: "Free", value: "✓" },
                ].map((s) => (
                  <div key={s.label} className="flex flex-col items-center gap-0.5">
                    <span className="text-white font-black text-lg" style={{ color: profileColor }}>{s.value}</span>
                    <span className="text-white/30 text-[10px] font-semibold uppercase tracking-wide">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── Connecting ── */}
          {callState === "connecting" && (
            <div className="flex-1 flex items-center justify-center">
              <div className="flex flex-col items-center gap-3">
                <div
                  className="w-12 h-12 rounded-full connect-spin"
                  style={{ border: `3px solid ${profileColor}25`, borderTopColor: profileColor }}
                />
                <p className="text-sm font-semibold" style={{ color: profileColor }}>
                  {selectedProfile.name} aa rahi/raha hai…
                </p>
              </div>
            </div>
          )}

          {/* ── Messages ── */}
          {messages.map((msg, idx) => (
            <MessageBubble
              key={msg.id}
              message={msg}
              isLatest={idx === messages.length - 1 && msg.role === "ai"}
              profile={selectedProfile}
            />
          ))}

          {/* ── Thinking ── */}
          {callState === "thinking" && <TypingIndicator profile={selectedProfile} />}

          {/* ── Interim transcript ── */}
          {interimTranscript && (
            <div className="flex gap-2 justify-end items-end animate-[fadeSlideUp_0.15s_ease-out]">
              <div className="px-4 py-2.5 text-sm italic max-w-[78%] rounded-2xl rounded-br-sm bg-white/5 border border-dashed border-white/12 text-white/45">
                {interimTranscript}
                <span className="inline-block w-1 h-3 ml-1 rounded-sm align-middle animate-pulse bg-white/35" />
              </div>
              <div className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-black text-white mb-4 bg-gradient-to-br from-slate-700 to-slate-800">
                Me
              </div>
            </div>
          )}

          <div ref={chatEndRef} className="h-1" />
        </div>

        {/* ════════ BOTTOM PANEL ════════ */}
        <div
          className="flex-shrink-0 relative z-10"
          style={{ borderTop: "1px solid rgba(255,255,255,0.055)" }}
        >
          {/* Confidence bar */}
          {confidence > 0 && (
            <div className="px-4 pt-3 pb-1">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-bold text-white/25 uppercase tracking-widest">Speaking Confidence</span>
                <span className="text-[10px] font-bold" style={{ color: profileColor }}>{confidence}%</span>
              </div>
              <div className="w-full rounded-full overflow-hidden h-1 bg-white/6">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${confidence}%`, background: `linear-gradient(90deg, ${profileColor}, ${profileColor}99)` }}
                />
              </div>
            </div>
          )}

          {/* Status + wave */}
          <div className="px-4 py-2 flex items-center justify-between">
            <p className="text-xs font-semibold transition-colors duration-300" style={{ color: statusConfig.color }}>
              {statusConfig.text}
            </p>
            <SoundWave active={isListening || callState === "speaking"} color={isListening ? "#f87171" : profileColor} />
          </div>

          {/* Error */}
          {error && (
            <div className="mx-4 mb-2 px-3 py-2 rounded-xl flex items-center justify-between text-xs bg-red-500/10 border border-red-500/20 text-red-300">
              <span>{error}</span>
              <button onClick={() => setError(null)} className="ml-2 opacity-60 hover:opacity-100 transition-opacity">✕</button>
            </div>
          )}

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 px-4 pb-6 pt-2">
            {callState === "idle" ? (
              <button
                onClick={handleStart}
                className="flex items-center gap-2.5 px-8 py-4 rounded-2xl text-white font-extrabold text-base transition-all duration-200 active:scale-95"
                style={{
                  background: `linear-gradient(135deg, ${profileColor}, ${profileColor}bb)`,
                  boxShadow: `0 8px 32px ${profileColor}45`,
                }}
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Start Session
              </button>
            ) : (
              <>
                {/* Mic button */}
                <button
                  onClick={handleMicToggle}
                  disabled={callState === "thinking" || callState === "connecting"}
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-200 active:scale-90 disabled:opacity-40 disabled:cursor-not-allowed ${isListening ? "mic-listening" : ""}`}
                  style={{
                    background: isListening
                      ? "linear-gradient(135deg, #ef4444, #f87171)"
                      : callState === "speaking"
                        ? `linear-gradient(135deg, #7c3aed, #a855f7)`
                        : "rgba(255,255,255,0.07)",
                    border: isListening
                      ? "2px solid #fca5a580"
                      : callState === "speaking"
                        ? `2px solid ${profileColor}55`
                        : "1.5px solid rgba(255,255,255,0.1)",
                    boxShadow: isListening ? "0 0 30px rgba(239,68,68,0.4)" : "0 4px 20px rgba(0,0,0,0.3)",
                  }}
                >
                  {isListening ? (
                    <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <rect x="6" y="6" width="12" height="12" rx="2" />
                    </svg>
                  ) : callState === "speaking" ? (
                    <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="8" y1="6" x2="8" y2="12" strokeLinecap="round" />
                      <line x1="12" y1="4" x2="12" y2="12" strokeLinecap="round" />
                      <line x1="16" y1="7" x2="16" y2="12" strokeLinecap="round" />
                      <path d="M8 12 C8 14 9 16 12 16 C15 16 16 14 16 12" strokeLinecap="round" />
                    </svg>
                  ) : (
                    <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="2">
                      <rect x="9" y="2" width="6" height="11" rx="3" fill="rgba(255,255,255,0.12)" />
                      <path d="M5 10v2a7 7 0 0014 0v-2" strokeLinecap="round" />
                      <line x1="12" y1="19" x2="12" y2="22" strokeLinecap="round" />
                      <line x1="8" y1="22" x2="16" y2="22" strokeLinecap="round" />
                    </svg>
                  )}
                </button>

                {/* End button */}
                <button
                  onClick={handleEnd}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold transition-all active:scale-95 bg-red-500/10 border border-red-500/25 text-red-300"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.27-.27.67-.36 1-.2 1.1.4 2.3.6 3.6.6.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.29 21 3 13.71 3 4.5c0-.55.45-1 1-1H8c.55 0 1 .45 1 1 0 1.3.2 2.5.6 3.6.1.33.02.73-.2 1L6.6 10.8z" transform="rotate(135 12 12)" />
                  </svg>
                  End
                </button>
              </>
            )}
          </div>
        </div>

        {/* ════════ VOICE PICKER MODAL ════════ */}
        {showVoicePicker && (
          <VoicePicker
            selectedId={selectedVoiceId}
            onSelect={setSelectedVoiceId}
            onClose={() => setShowVoicePicker(false)}
            disabled={isCallActive}
          />
        )}
      </div>
    </>
  );
};