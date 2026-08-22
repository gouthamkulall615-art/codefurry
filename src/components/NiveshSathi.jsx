import { useState, useRef, useEffect, useCallback } from "react";
import {
  PiRobot,
  PiX,
  PiPaperPlaneTilt,
} from "react-icons/pi";
import { cn } from "../lib/utils";
import { callNiveshSathi, extractPlanContext } from "../lib/niveshSathiPrompt";

const WELCOME_MESSAGE = {
  role: "assistant",
  content:
    "Hi! I'm Nivesh Sathi \ud83d\udc4b Ask me anything about SIPs, mutual funds, or how to use this app.",
};

const QUICK_PROMPTS = [
  "What's a SIP?",
  "How does this app work?",
  "Explain my results",
];

/**
 * Reads and parses the stored plan answers from localStorage.
 * Returns a trimmed context object or null if none exists.
 */
function readPlanContext() {
  try {
    const stored = localStorage.getItem("nivesh_sip_answers");
    if (!stored) return null;
    return extractPlanContext(JSON.parse(stored));
  } catch {
    return null;
  }
}

/**
 * Individual message bubble.
 */
function MessageBubble({ role, content }) {
  const isUser = role === "user";
  return (
    <div
      className={cn(
        "max-w-[85%] rounded-2xl px-3.5 py-2.5 font-body text-sm leading-relaxed whitespace-pre-wrap break-words",
        isUser
          ? "ml-auto bg-marigold-500 text-ink-900 rounded-br-sm"
          : "bg-paper-50 text-ink-900 dark:bg-ink-800 dark:text-paper-50 rounded-bl-sm border border-slate-200/60 dark:border-white/5"
      )}
    >
      {content}
    </div>
  );
}

/**
 * Animated typing indicator shown while waiting for a Gemini response.
 */
function TypingIndicator() {
  return (
    <div className="max-w-[60%] rounded-2xl rounded-bl-sm bg-paper-50 px-3.5 py-3 dark:bg-ink-800 border border-slate-200/60 dark:border-white/5">
      <span className="flex items-center gap-1">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-slate-400 dark:bg-slate-500"
            style={{ animation: `typing-dot 1.2s ease-in-out ${i * 0.2}s infinite` }}
          />
        ))}
      </span>
    </div>
  );
}

/**
 * NiveshSathi — floating AI chat assistant, fixed bottom-right on every page.
 * Mounted once at the app root so it persists across route changes.
 */
export default function NiveshSathi() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);
  const [planContext, setPlanContext] = useState(null);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  // Scroll to bottom whenever messages change or panel opens
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, open]);

  // Focus input when panel opens; re-read plan context from localStorage
  useEffect(() => {
    if (open) {
      setPlanContext(readPlanContext());
      setHasUnread(false);
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [open]);

  const handleSend = useCallback(async () => {
    const text = input.trim();
    if (!text || sending) return;

    const userMsg = { role: "user", content: text };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setSending(true);

    const reply = await callNiveshSathi(nextMessages, planContext);

    setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    setSending(false);

    // If panel closed while waiting, mark as unread
    if (!open) setHasUnread(true);
  }, [input, sending, messages, planContext, open]);

  const handleQuickPrompt = useCallback(
    (q) => {
      setInput(q);
      // small delay so input visually appears before sending
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    },
    []
  );

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );

  return (
    <>
      {/* ── Floating launcher button ── */}
      <button
        id="nivesh-sathi-btn"
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close Nivesh Sathi chat" : "Open Nivesh Sathi chat"}
        className={cn(
          "fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full",
          "bg-marigold-500 text-ink-900",
          "shadow-lg shadow-marigold-500/40",
          "transition-all duration-200 hover:scale-105 active:scale-95",
          "animate-chat-pop"
        )}
      >
        {/* Unread ping ring */}
        {hasUnread && !open && (
          <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-kumkum-500 opacity-75" />
            <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-kumkum-500" />
          </span>
        )}
        {open ? (
          <PiX className="text-2xl" />
        ) : (
          <PiRobot className="text-2xl" />
        )}
      </button>

      {/* ── Chat panel ── */}
      {open && (
        <div
          className={cn(
            "fixed bottom-24 right-6 z-50",
            "flex h-[500px] w-[360px] max-w-[calc(100vw-1.5rem)] flex-col",
            "overflow-hidden rounded-2xl",
            "bg-paper-100 dark:bg-ink-900",
            "shadow-2xl dark:shadow-black/60",
            "border border-slate-200/80 dark:border-white/8",
            "animate-slide-up"
          )}
        >
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-slate-200/80 dark:border-white/8 bg-paper-50/80 dark:bg-ink-950/60 px-4 py-3 backdrop-blur-sm">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-marigold-500/15 text-marigold-600 dark:text-marigold-400">
              <PiRobot className="text-lg" />
            </div>
            <div className="min-w-0">
              <p className="font-body text-sm font-semibold text-ink-900 dark:text-paper-50 leading-none">
                Nivesh Sathi
              </p>
              <p className="font-body text-[11px] text-slate-500 dark:text-paper-100/50 mt-0.5 leading-none">
                Your investing companion
              </p>
            </div>
            {/* Online indicator */}
            <span className="ml-auto flex items-center gap-1.5 text-[10px] font-semibold text-banyan-500 dark:text-banyan-500 shrink-0">
              <span className="h-1.5 w-1.5 rounded-full bg-banyan-500 inline-block" />
              AI
            </span>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4 scroll-smooth"
          >
            {messages.map((m, i) => (
              <MessageBubble key={i} role={m.role} content={m.content} />
            ))}

            {sending && <TypingIndicator />}

            {/* Spacer to ensure last message clears the bottom */}
            <div className="h-1" />
          </div>

          {/* Quick-start chips — shown only before first user message */}
          {messages.length === 1 && !sending && (
            <div className="flex flex-wrap gap-1.5 px-4 pb-2">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => handleQuickPrompt(q)}
                  className={cn(
                    "rounded-full border border-slate-200 dark:border-white/10",
                    "px-3 py-1.5 text-xs font-medium",
                    "text-slate-600 dark:text-paper-100/70 hover:text-ink-900 dark:hover:text-paper-50",
                    "hover:bg-paper-50 dark:hover:bg-ink-800",
                    "transition-colors"
                  )}
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input bar */}
          <div className="flex items-center gap-2 border-t border-slate-200/80 dark:border-white/8 px-3 py-2.5">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about SIPs, risk, or this app\u2026"
              disabled={sending}
              className={cn(
                "flex-1 rounded-full",
                "border border-slate-200 dark:border-white/10",
                "bg-paper-50 dark:bg-ink-800",
                "px-3.5 py-2 font-body text-sm",
                "text-ink-900 dark:text-paper-50",
                "placeholder:text-slate-400/70 dark:placeholder:text-paper-100/30",
                "focus:border-marigold-500 focus:outline-none",
                "transition-colors disabled:opacity-50"
              )}
            />
            <button
              type="button"
              onClick={handleSend}
              disabled={sending || !input.trim()}
              aria-label="Send message"
              className={cn(
                "flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
                "bg-marigold-500 text-ink-900",
                "transition-all hover:scale-105 active:scale-95",
                "disabled:opacity-40 disabled:hover:scale-100"
              )}
            >
              <PiPaperPlaneTilt className="text-base" />
            </button>
          </div>

          {/* Disclaimer */}
          <p className="px-4 pb-3 font-body text-[10px] leading-snug text-slate-400 dark:text-paper-100/25 text-center">
            Educational only — not personalised financial advice. Consult a SEBI-registered
            advisor for decisions specific to your situation.
          </p>
        </div>
      )}

      {/* Inline keyframe for typing dots (scoped, no global pollution) */}
      <style>{`
        @keyframes typing-dot {
          0%, 60%, 100% { opacity: 0.2; transform: translateY(0); }
          30% { opacity: 1; transform: translateY(-3px); }
        }
      `}</style>
    </>
  );
}
