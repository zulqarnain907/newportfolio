import { useState, useRef, useEffect } from "react";
import { X, RefreshCw, Send, Sparkles } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTIONS = [
  "Explain async/await",
  "How does useEffect work?",
  "What is a closure?",
];

// Simple renderer: splits on ```code blocks``` and renders them distinctly
function MessageContent({ text }: { text: string }) {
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
            {part}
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
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (overrideInput?: string) => {
    const text = (overrideInput ?? input).trim();
    if (!text || loading) return;

    const newMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      // ✅ FIX: calls /api/claude on your own server to avoid CORS.
      // Vite proxies /api/claude → https://api.anthropic.com/v1/messages
      // See vite.config.ts setup below.
      const response = await fetch("/api/claude", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system:
            "You are a helpful coding assistant embedded in a developer learning platform. Be concise, clear, and friendly. Format code in triple backtick blocks.",
          messages: newMessages,
        }),
      });

      if (!response.ok) {
        const err = await response.text();
        throw new Error(err);
      }

      const data = await response.json();
      const reply =
        data?.content?.find((b: any) => b.type === "text")?.text ??
        "No response received.";

      setMessages([...newMessages, { role: "assistant", content: reply }]);
    } catch (e: any) {
      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content: `Error: ${e?.message ?? "Something went wrong. Check your API proxy setup."}`,
        },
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
        {/* Pulse ring — only when closed */}
        {!isOpen && (
          <span className="absolute inset-0 rounded-full bg-violet-500 opacity-50 animate-ping" />
        )}
      </button>

      {/* ── Chat Panel ── */}
      {isOpen && (
        <div className="fixed bottom-28 right-7 z-[9998] w-[370px] max-w-[calc(100vw-2rem)] h-[500px] max-h-[calc(100vh-8rem)] bg-gray-900 border border-gray-700/60 rounded-2xl flex flex-col shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-3 duration-200">

          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-gray-800/80 border-b border-gray-700/60 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white leading-none">AI Assistant</p>
                <p className="text-[11px] text-gray-400 mt-0.5">Powered by Claude</p>
              </div>
            </div>
            <button
              onClick={() => setMessages([])}
              className="flex items-center gap-1.5 text-gray-400 hover:text-white text-xs border border-gray-600 hover:border-gray-400 rounded-lg px-2.5 py-1.5 transition-colors"
              title="Clear chat"
            >
              <RefreshCw className="w-3 h-3" />
              Clear
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3 scroll-smooth">

            {/* Empty state */}
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center gap-2 px-4">
                <div className="text-3xl mb-1">✦</div>
                <p className="text-white font-semibold text-base">Ask me anything</p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Questions about code, concepts, or debugging — I'm here to help.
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
                    ✦ Claude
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
                  ✦ Claude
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
              placeholder="Ask a question… (Enter to send)"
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