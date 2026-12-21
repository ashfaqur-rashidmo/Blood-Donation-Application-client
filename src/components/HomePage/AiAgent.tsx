"use client";

import { useEffect, useRef, useState } from "react";
import { API_URL } from "@/lib/Extra-Data";

type ChatMessage = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "Can I donate blood if I had a tattoo last month?",
  "What should I eat before donating?",
  "How long does a donation take?",
];

export default function AiAgent() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Keep the newest message visible.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, loading]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || loading) return;

    const next: ChatMessage[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/chatbot`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "The assistant is not available");

      setMessages([...next, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setMessages([
        ...next,
        {
          role: "assistant",
          content:
            err instanceof Error
              ? `Sorry, something went wrong: ${err.message}`
              : "Sorry, something went wrong.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="BloodLink Assistant"
          className="flex w-[340px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-xl border border-line bg-white shadow-[0_12px_28px_rgba(36,37,43,0.13)]"
        >
          <div className="bg-brand px-5 py-4">
            <p className="text-sm font-semibold text-white">BloodLink Assistant</p>
            <p className="mt-0.5 text-xs text-white/80">
              Ask about donor eligibility, preparation, the process or aftercare.
            </p>
          </div>

          <div ref={scrollRef} className="max-h-[320px] min-h-[160px] flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.length === 0 && (
              <div>
                <p className="text-sm leading-5 text-subtle">
                  Hi! I can answer basic questions about blood donation.
                </p>
                <div className="mt-3 flex flex-col items-start gap-2">
                  {SUGGESTIONS.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => send(suggestion)}
                      className="rounded-full border border-line bg-white px-3 py-1.5 text-left text-xs text-ink transition-colors hover:bg-paper"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((message, index) => (
              <div
                key={index}
                className={`max-w-[85%] rounded-lg px-3 py-2 text-sm leading-5 ${
                  message.role === "user"
                    ? "ml-auto bg-brand text-white"
                    : "bg-paper text-ink"
                }`}
              >
                {message.content}
              </div>
            ))}

            {loading && (
              <div className="max-w-[85%] rounded-lg bg-paper px-3 py-2 text-sm text-subtle">
                Thinking...
              </div>
            )}
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-line p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about blood donation..."
              aria-label="Message"
              className="h-9 min-w-0 flex-1 rounded-md border border-line bg-white px-3 text-sm text-ink placeholder:text-subtle focus:border-brand focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-brand text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                <path d="m22 2-7 20-4-9-9-4Z" />
                <path d="M22 2 11 13" />
              </svg>
            </button>
          </form>

          <p className="px-4 pb-3 text-[10px] leading-4 text-subtle">
            General information only - consult a healthcare professional for
            personal medical advice.
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-brand px-6 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(198,40,61,0.3)] transition-colors hover:bg-brand-dark"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          <path d="M13 8H7" />
          <path d="M17 12H7" />
        </svg>
        BloodLink Assistant
      </button>
    </div>
  );
}
