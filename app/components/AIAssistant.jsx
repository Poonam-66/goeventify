"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bot,
  X,
  Send,
  Sparkles,
  Circle,
} from "lucide-react";

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  const [chat, setChat] = useState([
    {
      type: "bot",
      text: "Hi! I'm your assistant 👋 Find vendors, plan events, or ask about GoEventify.",
    },
  ]);

  const messagesEndRef = useRef(null);

  const suggestions = [
    "Find a wedding photographer near me",
    "Caterers in my area",
    "Help me plan my event",
    "How does messaging work?",
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [chat]);

  const handleSend = () => {
    if (!message.trim()) return;

    const userMessage = message;

    setChat((prev) => [
      ...prev,
      {
        type: "user",
        text: userMessage,
      },
    ]);

    setMessage("");

    setTimeout(() => {
      setChat((prev) => [
        ...prev,
        {
          type: "bot",
          text: "I'm still learning 😊. AI responses will be available soon.",
        },
      ]);
    }, 800);
  };

  const handleSuggestion = (text) => {
    setChat((prev) => [
      ...prev,
      {
        type: "user",
        text,
      },
    ]);

    setTimeout(() => {
      setChat((prev) => [
        ...prev,
        {
          type: "bot",
          text: "Thanks! AI vendor recommendations will be available soon.",
        },
      ]);
    }, 800);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-[100] flex h-16 w-16 items-center justify-center rounded-full bg-(--secondary) text-white shadow-2xl transition duration-300 hover:bg-orange-600"
      >
        {!open && (
          <span className="absolute h-full w-full animate-ping rounded-full bg-(--secondary) opacity-20" />
        )}

        {open ? <X size={30} /> : <Bot size={30} />}
      </button>

      {/* Chat Box */}
      <div
        className={`fixed bottom-26 right-6 z-[100] flex h-[500px] w-[350px] flex-col overflow-hidden rounded-[32px] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.18)] transition-all duration-300 ${
          open
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-10 opacity-0"
        }`}
      >
        {/* Header */}
        <div className="bg-(--primary) p-5 text-white">
          <div className="flex items-center gap-4">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-white">
              <Sparkles size={26} className="text-(--secondary)" />

              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-green-500">
                <Circle
                  size={8}
                  fill="white"
                  className="text-white"
                />
              </span>
            </div>

            <div>
              <h3 className="text-lg font-bold">
                GoEventify Assistant
              </h3>

              <p className="text-sm text-white/80">
                Find vendors · Plan events · Get help
              </p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {chat.map((msg, index) => (
            <div
              key={index}
              className={`flex ${
                msg.type === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] rounded-3xl px-4 py-3 text-sm ${
                  msg.type === "user"
                    ? "rounded-br-md bg-(--secondary) text-white"
                    : "rounded-bl-md bg-gray-100 text-gray-700"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggestions */}
        <div className="border-t border-gray-100 bg-white px-5 py-4">
          <div className="flex flex-wrap gap-2">
            {suggestions.map((item) => (
              <button
                key={item}
                onClick={() => handleSuggestion(item)}
                className="rounded-full border border-gray-200 px-4 py-2 text-xs text-gray-700 transition hover:border-(--secondary) hover:bg-orange-50"
              >
                {item}
              </button>
            ))}
          </div>

          <p className="mt-4 text-xs text-gray-400">
            AI can make mistakes. Always verify vendor details.
          </p>
        </div>

        {/* Input */}
        <div className="border-t border-gray-100 bg-white p-4">
          <div className="flex items-center gap-3 rounded-2xl border border-gray-200 px-4 py-3 focus-within:border-(--secondary)">
            <input
              value={message}
              onChange={(e) =>
                setMessage(e.target.value)
              }
              onKeyDown={(e) =>
                e.key === "Enter" && handleSend()
              }
              type="text"
              placeholder="Ask about vendors or GoEventify…"
              className="flex-1 outline-none"
            />

            <button
              onClick={handleSend}
              className="text-(--secondary)"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}