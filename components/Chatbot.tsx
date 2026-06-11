"use client";

import { useEffect, useRef, useState } from "react";

type Message = { role: "user" | "assistant"; content: string };

const suggestions = [
  "What's the 4-bit CPU about?",
  "What is FocusFlow?",
  "What's his strongest language?",
  "How do I contact him?",
];

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi — ask me anything about Viet. Projects, skills, experience, or how to get in touch.",
    },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, busy]);

  const send = async (text: string) => {
    const question = text.trim();
    if (!question || busy) return;

    const next: Message[] = [...messages, { role: "user", content: question }];
    setMessages(next);
    setInput("");
    setBusy(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        // The greeting is UI-only; the API expects the thread to start with a user turn.
        body: JSON.stringify({ messages: next.slice(1) }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as { reply?: string };
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply ?? "Something went wrong — try again?" },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I couldn't reach the server. Email Viet directly at vietnguy05@gmail.com.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="border border-line">
      <div ref={logRef} className="h-80 space-y-4 overflow-y-auto p-6" aria-live="polite">
        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
            <div
              className={
                m.role === "user"
                  ? "max-w-[85%] bg-fg px-4 py-3 leading-relaxed text-bg"
                  : "max-w-[85%] border border-line px-4 py-3 leading-relaxed"
              }
            >
              {m.content}
            </div>
          </div>
        ))}
        {busy && (
          <div className="flex justify-start">
            <div className="mono-label border border-line px-4 py-3">thinking…</div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2 border-t border-line p-4">
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => send(s)}
            disabled={busy}
            className="mono-label border border-line px-3 py-1.5 transition-colors hover:bg-fg hover:!text-bg disabled:opacity-40"
          >
            {s}
          </button>
        ))}
      </div>

      <form
        className="flex border-t border-line"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about Viet…"
          aria-label="Ask a question about Viet"
          maxLength={500}
          className="w-full bg-transparent px-6 py-4 outline-none placeholder:text-muted"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          className="mono-label shrink-0 border-l border-line px-6 !text-fg transition-colors hover:bg-fg hover:!text-bg disabled:opacity-40"
        >
          Send
        </button>
      </form>
    </div>
  );
}
