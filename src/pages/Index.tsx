import React, { useState, useEffect, useRef, FormEvent } from "react";
import { Send, Loader2, PanelLeft } from "lucide-react";

const WEBHOOK_URL = import.meta.env.VITE_WEBHOOK_URL;

type Message = {
  role: "user" | "assistant";
  content: string;
};

const Index = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hello! How can I help you today?" },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const sendMessage = async (e?: FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: input };
    // setMessages((prev) => [...prev, userMessage]);
    setMessages([userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: userMessage.content }),
      });

      const raw = await res.text();
      let assistantText = raw;

      try {
        const json = JSON.parse(raw);

        const extractText = (obj: any): string | null => {
          if (Array.isArray(obj?.content)) {
            return obj.content
              .filter((b: any) => b?.text)
              .map((b: any) => b.text)
              .join("\n\n");
          }
          if (Array.isArray(obj?.output)) {
            for (const o of obj.output) {
              const t = extractText(o);
              if (t) return t;
            }
          }
          return null;
        };

        assistantText = extractText(json) ?? raw;
      } catch {}

      // setMessages((prev) => [
      //   ...prev,
      //   { role: "assistant", content: assistantText },
      // ]);
      setMessages([
        userMessage,
        { role: "assistant", content: assistantText },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "🚧 Server not responding. Try again in a moment." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      textarea::-webkit-scrollbar {
        width: 6px;
      }

      textarea::-webkit-scrollbar-track {
        background: transparent;
      }

      textarea::-webkit-scrollbar-thumb {
        background: #555;
        border-radius: 10px;
      }

      textarea::-webkit-scrollbar-thumb:hover {
        background: #777;
      }

      textarea {
        scrollbar-width: thin;
        scrollbar-color: #555 transparent;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);
  
  return (
    <div className="flex h-screen bg-[#0f0f0f] text-white">

      {sidebarOpen && (
        <aside className="w-64 bg-[#171717] border-r border-[#2a2a2a] flex flex-col transition-all duration-300">
          
          <div className="p-4 font-semibold border-b border-[#2a2a2a]">
            Dcode
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="p-3 hover:bg-[#2a2a2a] cursor-pointer">
              + New Chat
            </div>
            <div className="p-3 text-sm text-gray-400">
              Previous Chat
            </div>
          </div>

          <div className="border-t border-[#2a2a2a] p-4 text-xs text-gray-500 text-center">
            Made with{" "}
            <span className="text-red-500 animate-pulse">❤️</span>{" "}
            by <span className="font-medium text-gray-400">Deepak</span>
          </div>

        </aside>
      )}

      <main className="flex flex-col flex-1 relative">

        <div className="flex items-center gap-4 p-4 border-b border-[#2a2a2a]">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-[#1f1f1f] rounded-lg"
          >
            <PanelLeft className="w-5 h-5" />
          </button>
          <h1 className="font-semibold text-lg">Dcode</h1>
        </div>

        <div className="flex-1 overflow-y-auto flex justify-center px-4 py-6">
          <div className="w-full md:w-[60%] space-y-6">
            {messages.map((msg, idx) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={idx}
                  className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                      isUser
                        ? "bg-blue-600 text-white"
                        : "bg-[#1f1f1f] text-gray-200"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>
        </div>

        <form
          onSubmit={sendMessage}
          className="border-t border-[#2a2a2a] bg-[#0f0f0f] p-4 flex justify-center"
        >
          <div className="w-full md:w-[60%] bg-[#1f1f1f] rounded-2xl px-4 py-3 flex items-end gap-3">

            <div className="flex-1 relative">
              <textarea
                value={input}
                rows={1}
                onChange={(e) => {
                  const el = e.target;
                  setInput(el.value);

                  el.style.height = "auto";

                  const maxHeight = 200;
                  if (el.scrollHeight <= maxHeight) {
                    el.style.height = el.scrollHeight + "px";
                  } else {
                    el.style.height = maxHeight + "px";
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Message Dcode…"
                className="w-full resize-none bg-transparent outline-none text-sm placeholder-gray-400 min-h-[44px] max-h-[200px] overflow-y-auto"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="shrink-0 text-white disabled:opacity-40 mb-1"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
            </button>

          </div>
        </form>
      </main>
    </div>
  );
};

export default Index;