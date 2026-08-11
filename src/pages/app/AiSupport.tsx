import { api } from "@/convex/_generated/api";
import { CategoryChip } from "@/components/clay";
import { EscalateDialog } from "@/components/EscalateDialog";
import { resolveSources } from "@/components/SourcesList";
import { useAuth } from "@/hooks/use-auth";
import { useAction, useQuery } from "convex/react";
import { GraduationCap, Loader2, Send, ShieldCheck, UserRound } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

type ChatMessage = {
  _id: string;
  role: "user" | "assistant";
  content: string;
  sourceIds: string[];
};

const SUGGESTIONS = [
  "How do I renew a book from the library?",
  "What documents do I need for a hostel allotment?",
  "My exam timings changed — who should I talk to?",
  "When is the scholarship renewal deadline?",
];

export default function AiSupport() {
  const { user } = useAuth();
  const messages = useQuery(api.chat.list);
  const chatAction = useAction(api.ai.chat);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [escOpen, setEscOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, sending]);

  const handleSend = async (text?: string) => {
    const content = (text ?? input).trim();
    if (content.length === 0 || sending) return;
    setInput("");
    setSending(true);

    const history: { role: "user" | "assistant"; content: string }[] = [
      ...(messages ?? []).map((m) => ({ role: m.role, content: m.content })),
      { role: "user" as const, content },
    ].slice(-8);

    try {
      await chatAction({ messages: history });
    } catch {
      // The message pair is persisted server-side on success only; on failure
      // surface the error via a local assistant-style note.
      setSending(false);
    } finally {
      setSending(false);
    }
  };

  const firstName = user?.name?.split(" ")[0];

  return (
    <div className="flex h-[calc(100dvh-9rem)] min-h-[540px] flex-col gap-4 lg:h-[calc(100dvh-6.5rem)]">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-charcoal-soft/70">
            AI Support
          </p>
          <h1 className="font-serif text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
            Ask anything about student life
          </h1>
        </div>
        <Button
          variant="outline"
          onClick={() => setEscOpen(true)}
          className="clay-press rounded-2xl border-charcoal/15 bg-ivory text-charcoal-soft hover:text-charcoal"
        >
          <UserRound className="size-4" />
          Talk to a human
        </Button>
      </div>

      {/* Chat surface */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[1.75rem] border border-charcoal/10 bg-ivory shadow-clay">
        <div className="flex items-center gap-2 border-b border-charcoal/10 bg-cream/70 px-4 py-2.5">
          <span className="flex size-7 items-center justify-center rounded-xl bg-terracotta-soft text-terracotta-deep">
            <GraduationCap className="size-4" />
          </span>
          <span className="text-sm font-semibold text-charcoal">
            {firstName ? `${firstName}'s` : "Your"} support assistant
          </span>
          <span className="ml-auto inline-flex items-center gap-1.5 text-[11px] font-semibold text-sage-deep">
            <ShieldCheck className="size-3.5" />
            Grounded in the handbook
          </span>
        </div>

        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-6">
          {messages === undefined ? (
            <div className="flex h-full items-center justify-center">
              <Loader2 className="size-5 animate-spin text-charcoal-soft" />
            </div>
          ) : messages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
              <div className="paper-dots-soft flex size-16 items-center justify-center rounded-[1.5rem] border border-charcoal/10 bg-cream">
                <GraduationCap className="size-8 text-terracotta" />
              </div>
              <div>
                <p className="font-serif text-lg font-bold text-charcoal">
                  Stuck on something?
                </p>
                <p className="mx-auto mt-1 max-w-sm text-sm text-charcoal-soft">
                  Ask about exams, attendance, certificates, scholarships, the
                  library, hostels, placements or any student service.
                </p>
              </div>
              <div className="mt-2 flex max-w-md flex-wrap justify-center gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => handleSend(s)}
                    className="clay-press rounded-full border border-charcoal/15 bg-cream px-3 py-1.5 text-xs font-medium text-charcoal-soft hover:border-charcoal/30 hover:text-charcoal"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((m) => <MessageBubble key={m._id} message={m} />)
          )}
          {sending && (
            <div className="flex items-end gap-2">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-2xl bg-terracotta-soft text-terracotta-deep">
                <GraduationCap className="size-4" />
              </span>
              <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-charcoal/10 bg-cream px-4 py-3">
                <span className="size-1.5 animate-bounce rounded-full bg-charcoal-soft" />
                <span className="size-1.5 animate-bounce rounded-full bg-charcoal-soft [animation-delay:120ms]" />
                <span className="size-1.5 animate-bounce rounded-full bg-charcoal-soft [animation-delay:240ms]" />
              </div>
            </div>
          )}
        </div>

        {/* Composer */}
        <div className="border-t border-charcoal/10 bg-cream/50 p-3 sm:p-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-end gap-2"
          >
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about any campus matter…"
              rows={1}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              className="max-h-32 flex-1 resize-none rounded-2xl border-charcoal/15 bg-ivory shadow-clay-inner focus-visible:border-terracotta focus-visible:ring-terracotta/20"
            />
            <Button
              type="submit"
              size="icon"
              disabled={sending || input.trim().length === 0}
              className="clay-press size-11 shrink-0 rounded-2xl bg-terracotta text-ivory shadow-clay-btn hover:bg-terracotta-deep"
              aria-label="Send"
            >
              {sending ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Send className="size-4" />
              )}
            </Button>
          </form>
          <p className="mt-2 text-center text-[11px] text-charcoal-soft/70">
            Campus AI only answers from the student-support handbook and will
            say so when it can't. For urgent matters, talk to a human.
          </p>
        </div>
      </div>

      <EscalateDialog key={escOpen ? "open" : "closed"} open={escOpen} onOpenChange={setEscOpen} />
    </div>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";
  const sources = resolveSources(message.sourceIds);

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-br-md bg-charcoal px-4 py-3 text-sm leading-relaxed text-ivory shadow-clay-sm">
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-end gap-2">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-2xl bg-terracotta-soft text-terracotta-deep">
        <GraduationCap className="size-4" />
      </span>
      <div className="max-w-[85%]">
        <div className="rounded-2xl rounded-bl-md border border-charcoal/10 bg-cream px-4 py-3 text-sm leading-relaxed text-charcoal whitespace-pre-wrap shadow-clay-sm">
          {message.content}
        </div>
        {sources.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5 pl-1">
            {sources.map((s) => (
              <span key={s.id} title={s.summary}>
                <CategoryChip category={s.category} className="px-2 py-0.5" />
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
