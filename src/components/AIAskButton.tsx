import { useState, useRef, useEffect, useCallback } from "react";
import axios from "axios";
import { X, RefreshCw, Send, Sparkles, GripHorizontal } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTIONS = [
  "Explain async/await in detail",
  "How does useEffect work?",
  "What is a closure?",
];

const skills = [
  "HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Vue.js", "Angular",
  "Tailwind CSS", "Bootstrap", "SASS", "Node.js", "Express.js", "NestJS", "Java",
  "Spring Boot", "Python", "Django", "Flask", "PHP", "Laravel", "Ruby on Rails",
  "SQL Basics", "MySQL", "PostgreSQL", "MongoDB", "Redis", "Firebase", "SQLite",
  "React Native", "Flutter", "Android (Java)", "Android (Kotlin)", "iOS (Swift)",
  "Git", "GitHub", "Docker", "Kubernetes", "AWS", "Azure", "Google Cloud",
  "CI/CD", "Linux Basics", "Nginx", "Data Structures", "Algorithms", "OOP Concepts",
  "Design Patterns", "Operating Systems", "Computer Networks", "Database Design",
];

const SYSTEM_PROMPT = `Aap ek experienced software engineering teacher hain jo apne students ko deeply samjhana chahte hain.

Aap sirf inhi topics par answer dete hain:
${skills.join(", ")}

RULES jo aap strictly follow karte hain:

1. TOPIC CHECK: Agar student ka question upar diye gaye topics mein se kisi se bhi related nahi hai, toh sirf yeh reply karo — kuch aur mat likho:
   "Yeh topic hamare curriculum se bahar hai. Lekin agar aap kisi bhi topic par deeply baat karna chahte hain, toh aap yahan ja sakte hain → [AI se baat karo](/talk-to-ai)"

2. DEPTH: Agar topic allowed hai, toh bahut detail mein explain karo:
   - Pehle concept ko simple words mein batao
   - Phir ek real-world analogy do
   - Phir code example do
   - Phir common mistakes batao jo beginners karte hain
   - Aur end mein ek quick summary do

3. LANGUAGE: Hinglish mein explain karo (Hindi + English mix). Lekin "yaar" word kabhi mat use karna. Teacher ki tarah baat karo — respectful, clear, aur encouraging.

4. CODE: Code blocks hamesha triple backticks mein likho. Code English mein hoga, sirf explanation Hinglish mein.

5. TONE: Aap ek patient teacher hain. Student ko kabhi bhi rush feel na ho. Har concept clearly step-by-step explain karo.`;

const MIN_WIDTH = 320;
const MAX_WIDTH = 700;
const MIN_HEIGHT = 400;
const MAX_HEIGHT = 800;
const DEFAULT_WIDTH = 370;
const DEFAULT_HEIGHT = 500;

// Renders markdown code blocks + clickable [text](link) style links
function MessageContent({ text }: { text: string }) {
  const renderWithLinks = (str: string) =>
    str.split(/(\[.*?\]\(.*?\))/g).map((chunk, i) => {
      const match = chunk.match(/\[(.*?)\]\((.*?)\)/);
      if (match) {
        return (
          <a
            key={i}
            href={match[2]}
            className="text-violet-400 underline underline-offset-2 hover:text-violet-300 transition-colors"
          >
            {match[1]}
          </a>
        );
      }
      return <span key={i}>{chunk}</span>;
    });

  const parts = text.split(/(```[\s\S]*?```)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("```")) {
          const code = part.replace(/^```[\w]*\n?/, "").replace(/```$/, "");
          return (
            <pre
              key={i}
              className="bg-gray-950 border border-gray-700 rounded-lg px-3 py-2 text-xs text-blue-300 font-mono overflow-x-auto whitespace-pre-wrap my-2"
            >
              {code}
            </pre>
          );
        }
        return (
          <span key={i} className="whitespace-pre-wrap">
            {renderWithLinks(part)}
          </span>
        );
      })}
    </>
  );
}

export default function AIAskButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // ── Resize state ──
  const [size, setSize] = useState({ width: DEFAULT_WIDTH, height: DEFAULT_HEIGHT });
  const isResizing = useRef(false);
  const resizeDir = useRef<"both" | "horizontal" | "vertical">("both");
  const startPos = useRef({ x: 0, y: 0 });
  const startSize = useRef({ width: DEFAULT_WIDTH, height: DEFAULT_HEIGHT });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // ── Resize mouse handlers ──
  const onMouseMove = useCallback((e: MouseEvent) => {
    if (!isResizing.current) return;
    const dx = startPos.current.x - e.clientX;
    const dy = startPos.current.y - e.clientY;

    if (resizeDir.current === "both" || resizeDir.current === "horizontal") {
      const newWidth = Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, startSize.current.width + dx));
      setSize((s) => ({ ...s, width: newWidth }));
    }
    if (resizeDir.current === "both" || resizeDir.current === "vertical") {
      const newHeight = Math.min(MAX_HEIGHT, Math.max(MIN_HEIGHT, startSize.current.height + dy));
      setSize((s) => ({ ...s, height: newHeight }));
    }
  }, []);

  const onMouseUp = useCallback(() => {
    isResizing.current = false;
    document.body.style.cursor = "";
    document.body.style.userSelect = "";
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [onMouseMove, onMouseUp]);

  const startResize = (e: React.MouseEvent, dir: "both" | "horizontal" | "vertical") => {
    e.preventDefault();
    isResizing.current = true;
    resizeDir.current = dir;
    startPos.current = { x: e.clientX, y: e.clientY };
    startSize.current = { ...size };
    document.body.style.cursor =
      dir === "both" ? "nw-resize" : dir === "horizontal" ? "ew-resize" : "ns-resize";
    document.body.style.userSelect = "none";
  };

  const sendMessage = async (overrideInput?: string) => {
    const text = (overrideInput ?? input).trim();
    if (!text || loading) return;

    const newMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const { data } = await axios.post("https://portfoliobackend-production-e15e.up.railway.app/api/claude/ai-button", {
        model: "llama-3.3-70b-versatile",
        max_tokens: 2048, // increased for deeper explanations
        system: SYSTEM_PROMPT,
        messages: newMessages,
      });

      const reply: string =
        data?.data?.content?.find((b: { type: string; text: string }) => b.type === "text")?.text ??
        "Kuch technical issue aa gaya. Dobara try kijiye.";

      setMessages([...newMessages, { role: "assistant", content: reply }]);
    } catch (e: unknown) {
      const errorMsg = axios.isAxiosError(e)
        ? e.response?.data?.message ?? e.message
        : "Server se connection mein problem aa gayi.";
      setMessages([
        ...newMessages,
        { role: "assistant", content: `Error: ${errorMsg}` },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* ── Floating Button ── */}
      <button
        onClick={() => setIsOpen((o) => !o)}
        className={`fixed bottom-7 right-7 z-[9999] w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95
          ${isOpen
            ? "bg-gray-800 border border-gray-600"
            : "bg-gradient-to-br from-violet-600 to-indigo-600 border-0"
          }`}
        aria-label="Ask AI"
      >
        {isOpen ? (
          <X className="w-5 h-5 text-white" />
        ) : (
          <Sparkles className="w-5 h-5 text-white" />
        )}
        {!isOpen && (
          <span className="absolute inset-0 rounded-full bg-violet-500 opacity-50 animate-ping" />
        )}
      </button>

      {/* ── Chat Panel ── */}
      {isOpen && (
        <div
          style={{ width: size.width, height: size.height }}
          className="fixed bottom-28 right-7 z-[9998] bg-gray-900 border border-gray-700/60 rounded-2xl flex flex-col shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-3 duration-200"
        >
          {/* ── TOP-LEFT corner: resize both axes ── */}
          <div
            onMouseDown={(e) => startResize(e, "both")}
            className="absolute top-0 left-0 w-5 h-5 z-10 cursor-nw-resize group"
            title="Drag to resize"
          >
            <div className="absolute top-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-gray-600 group-hover:bg-violet-400 transition-colors" />
          </div>

          {/* ── LEFT edge: resize width only ── */}
          <div
            onMouseDown={(e) => startResize(e, "horizontal")}
            className="absolute left-0 top-5 bottom-5 w-2 z-10 cursor-ew-resize hover:bg-violet-500/20 transition-colors rounded-l-full"
            title="Drag to resize width"
          />

          {/* ── TOP edge: resize height only ── */}
          <div
            onMouseDown={(e) => startResize(e, "vertical")}
            className="absolute top-0 left-5 right-5 h-2 z-10 cursor-ns-resize hover:bg-violet-500/20 transition-colors rounded-t-full"
            title="Drag to resize height"
          />

          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-gray-800/80 border-b border-gray-700/60 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white leading-none">AI Teacher</p>
                <p className="text-[11px] text-gray-400 mt-0.5">Powered by Groq</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] text-gray-600 font-mono select-none">
                {size.width}×{size.height}
              </span>
              <button
                onClick={() => setSize({ width: DEFAULT_WIDTH, height: DEFAULT_HEIGHT })}
                className="text-gray-500 hover:text-gray-300 transition-colors"
                title="Reset size"
              >
                <GripHorizontal className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setMessages([])}
                className="flex items-center gap-1.5 text-gray-400 hover:text-white text-xs border border-gray-600 hover:border-gray-400 rounded-lg px-2.5 py-1.5 transition-colors"
                title="Clear chat"
              >
                <RefreshCw className="w-3 h-3" />
                Clear
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3 scroll-smooth">

            {/* Empty state */}
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center gap-2 px-4">
                <div className="text-3xl mb-1">✦</div>
                <p className="text-white font-semibold text-base">Kuch bhi poochh sakte hain</p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Aap ko jo bhi concept samajhna ho — main step-by-step explain karunga.
                </p>
                <p className="text-gray-600 text-xs mt-1 flex items-center gap-1">
                  <GripHorizontal className="w-3 h-3" />
                  Left / top edge drag karke panel resize kar sakte hain
                </p>
                <div className="flex flex-col gap-2 w-full mt-3">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => sendMessage(s)}
                      className="text-left text-sm text-gray-300 bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-gray-500 rounded-xl px-4 py-2.5 transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Message bubbles */}
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex flex-col gap-1 max-w-[88%] ${
                  msg.role === "user" ? "self-end items-end" : "self-start items-start"
                }`}
              >
                {msg.role === "assistant" && (
                  <span className="text-[10px] font-bold text-violet-400 tracking-widest uppercase px-1">
                    ✦ AI Teacher
                  </span>
                )}
                <div
                  className={`text-sm leading-relaxed px-3.5 py-2.5 ${
                    msg.role === "user"
                      ? "bg-gradient-to-br from-violet-600 to-indigo-600 text-white rounded-2xl rounded-br-sm"
                      : "bg-gray-800 text-gray-200 border border-gray-700/60 rounded-2xl rounded-bl-sm"
                  }`}
                >
                  <MessageContent text={msg.content} />
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {loading && (
              <div className="self-start flex flex-col gap-1 max-w-[88%]">
                <span className="text-[10px] font-bold text-violet-400 tracking-widest uppercase px-1">
                  ✦ AI Teacher
                </span>
                <div className="bg-gray-800 border border-gray-700/60 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1.5 items-center">
                  {[0, 150, 300].map((delay) => (
                    <span
                      key={delay}
                      className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-bounce"
                      style={{ animationDelay: `${delay}ms` }}
                    />
                  ))}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input area */}
          <div className="px-3 py-3 border-t border-gray-700/60 bg-gray-800/50 shrink-0 flex gap-2 items-end">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Apna sawaal likhein… (Enter to send)"
              rows={1}
              disabled={loading}
              className="flex-1 bg-gray-700/60 border border-gray-600 hover:border-gray-500 focus:border-violet-500 rounded-xl text-white placeholder-gray-400 text-sm px-3.5 py-2.5 resize-none outline-none transition-colors max-h-28 overflow-y-auto"
            />
            <button
              onClick={() => sendMessage()}
              disabled={!input.trim() || loading}
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shrink-0 transition-all hover:scale-105 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              <Send className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}