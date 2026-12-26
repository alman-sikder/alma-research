"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Send, X, Sparkles, Loader2 } from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
}

interface ChatWidgetProps {
  activeMethodologyName: string;
  whatsappNumber: string;
}

const starterPrompts = [
  "Which research type fits a ৳3,000 budget?",
  "Amar US admissions er jonno kon topic bhalo hobe?",
  "How do I start a project with Mentor Alman?",
];

function renderMessageWithLinks(text: string) {
  const urlRegex = /(https?:\/\/[^\s)]+)/g;
  const parts = text.split(urlRegex);
  return parts.map((part, idx) => {
    if (urlRegex.test(part)) {
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="underline font-semibold text-sage hover:text-gold break-all"
        >
          {part}
        </a>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function ChatWidget({
  activeMethodologyName,
  whatsappNumber,
}: ChatWidgetProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: `Hi! I'm the ALMA Research Mentor Bot. Ask me anything in English, বাংলা, or Banglish about research methodologies, low-budget prototypes, AI ethics, or US admissions ECAs!`,
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const nextHistory = [...messages, { role: "user" as const, text: trimmed }];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          activeMethodology: activeMethodologyName,
          history: messages.slice(-6),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            text:
              data.error ||
              `Sorry, I hit a snag. Message Mentor Alman directly: https://wa.me/${whatsappNumber}`,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", text: data.reply },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: `Network error. You can reach Mentor Alman on WhatsApp: https://wa.me/${whatsappNumber}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mb-3 w-[340px] sm:w-[390px] bg-cream border border-charcoal/20 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[540px]"
          >
            {/* Header */}
            <div className="bg-sage text-cream px-4 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gold text-charcoal flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-serif font-bold text-sm leading-none">
                    ALMA Mentor Bot
                  </p>
                  <p className="text-[11px] text-gold-light font-mono mt-0.5">
                    EN · বাংলা · Banglish
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1 rounded-lg hover:bg-white/10 text-cream"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-3 bg-cream"
            >
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${
                    m.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                      m.role === "user"
                        ? "bg-charcoal text-cream rounded-br-sm"
                        : "bg-cream-dark text-charcoal border border-charcoal/10 rounded-bl-sm"
                    }`}
                  >
                    {renderMessageWithLinks(m.text)}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="bg-cream-dark border border-charcoal/10 rounded-2xl px-3.5 py-2.5 flex items-center gap-2 text-xs text-charcoal-light">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-sage" />
                    Thinking...
                  </div>
                </div>
              )}

              {messages.length === 1 && (
                <div className="pt-2 space-y-1.5">
                  <p className="text-[11px] font-mono text-charcoal-light">
                    Quick questions:
                  </p>
                  {starterPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="block w-full text-left text-xs px-3 py-2 rounded-xl bg-sage-muted/70 hover:bg-sage-muted text-sage font-medium transition-colors"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="p-3 border-t border-charcoal/10 bg-cream-dark/40 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask in English, বাংলা, or Banglish..."
                className="flex-1 bg-cream border border-charcoal/15 rounded-xl px-3 py-2 text-xs sm:text-sm text-charcoal placeholder:text-charcoal-light/60 focus:outline-none focus:border-sage"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="p-2.5 rounded-xl bg-sage hover:bg-sage-light disabled:opacity-50 text-cream transition-colors"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-2.5 bg-charcoal hover:bg-sage text-cream font-semibold px-4 py-3.5 rounded-full shadow-xl border border-gold/40 transition-all"
        aria-label="Open ALMA Mentor Bot"
      >
        <MessageSquare className="w-5 h-5 text-gold" />
        <span className="text-sm hidden sm:inline">Ask Mentor Bot</span>
      </button>
    </div>
  );
}
