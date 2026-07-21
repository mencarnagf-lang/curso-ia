import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, Sparkles, Trash2, ArrowRight } from "lucide-react";
import { ChatMessage, Course } from "../types";

interface FloatingChatbotProps {
  activeCourse: Course | null;
}

export default function FloatingChatbot({ activeCourse }: FloatingChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: "¡Hola! 👋 Soy tu **Asistente Virtual Digital Edge**.\n\nEstoy aquí para guiarte en tu ruta de capacitación. Pregúntame sobre Inteligencia Artificial, Estrategia de Datos o cómo certificarte en Telefónica.",
      timestamp: new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isLoading, isOpen]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content
          })),
          context: activeCourse ? {
            courseName: activeCourse.title,
            progress: 30
          } : null
        })
      });

      if (!response.ok) {
        throw new Error("API call failed");
      }

      const data = await response.json();
      const assistantMsg: ChatMessage = {
        role: "assistant",
        content: data.text || "Lo siento, no pude procesar la consulta.",
        timestamp: new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (error) {
      console.error("Floating chatbot error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "⚠️ **Ocurrió un error al contactar al servidor.** Verifica tu conexión de red.",
          timestamp: new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const presetQueries = [
    "¿Qué es Prompt Engineering?",
    "Explícame RAG",
    "¿Cómo obtengo mi certificado?"
  ];

  return (
    <div id="floating-chatbot-container" className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Chat Window Panel */}
      {isOpen && (
        <div 
          id="floating-chat-window" 
          className="mb-4 w-[360px] sm:w-[400px] h-[480px] bg-white rounded-2xl border border-border-light shadow-2xl flex flex-col justify-between overflow-hidden animate-fade-in"
        >
          {/* Header */}
          <div className="bg-tertiary text-white p-4 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-sans text-sm font-bold">Asistente Digital Edge</h4>
                <div className="flex items-center space-x-1.5 mt-0.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-secondary animate-pulse" />
                  <span className="text-[10px] text-slate-300 font-semibold uppercase">En Línea • Gemini 3.5</span>
                </div>
              </div>
            </div>
            
            <button 
              onClick={() => setIsOpen(false)}
              className="text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-bg-base/20">
            {messages.map((msg, index) => {
              const isBot = msg.role === "assistant";
              return (
                <div 
                  key={index}
                  className={`flex items-start space-x-2.5 max-w-[85%] ${
                    isBot ? "mr-auto" : "ml-auto flex-row-reverse space-x-reverse"
                  }`}
                >
                  <div className={`flex h-7 w-7 items-center justify-center rounded-full shrink-0 ${
                    isBot ? "bg-primary text-white" : "bg-secondary text-white"
                  }`}>
                    {isBot ? <Bot className="h-4 w-4" /> : <X className="hidden" />}
                  </div>

                  <div className="space-y-0.5">
                    <div className={`p-3 rounded-xl text-xs leading-relaxed border ${
                      isBot 
                        ? "bg-white text-tertiary border-border-light shadow-sm rounded-tl-none whitespace-pre-line" 
                        : "bg-secondary/10 text-secondary-dark border-secondary/15 rounded-tr-none"
                    }`}>
                      {msg.content}
                    </div>
                    <p className={`text-[8px] text-on-surface-variant/70 font-mono ${
                      isBot ? "text-left" : "text-right"
                    }`}>
                      {msg.timestamp}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Loading typing indicator */}
            {isLoading && (
              <div className="flex items-start space-x-2.5 mr-auto">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white shrink-0">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="bg-white border border-border-light px-3 py-2.5 rounded-xl rounded-tl-none flex items-center space-x-1 text-primary">
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Preset Chips */}
          {messages.length === 1 && (
            <div className="px-4 py-2 bg-bg-base/30 border-t border-border-light/40 flex flex-wrap gap-1.5">
              {presetQueries.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(q)}
                  className="text-[10px] font-semibold text-primary bg-primary/5 hover:bg-primary/10 px-2 py-1 rounded border border-primary/10 transition-all cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Footer Input Bar */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputText);
            }}
            className="p-3 border-t border-border-light bg-white flex items-center space-x-2"
          >
            <input 
              type="text"
              placeholder="Escribe tu consulta tecnológica..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 border border-border-light rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 bg-bg-base/30 focus:bg-white transition-all"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isLoading}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white hover:bg-primary-dark transition-all disabled:opacity-45 cursor-pointer shadow"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Action Button Trigger */}
      <button
        id="floating-chatbot-trigger"
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-primary hover:bg-primary-dark text-white shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer border border-primary-dark/20"
        title="Pregunta a tu Mentor de IA"
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageSquare className="h-6 w-6" />
        )}
      </button>

    </div>
  );
}
