import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Sparkles, Send, Paperclip, Radio, Bot, User as UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/_app/chat")({
  component: ChatPage,
  head: () => ({ meta: [{ title: "AI Chat · ResQAI" }] }),
});

type Msg = { role: "user" | "ai"; content: string; time: string };

const seed: Msg[] = [
  { role: "ai", content: "Good afternoon. I'm ResQAI Copilot. Ask me about active incidents, resource allocation, or predictive models.", time: "14:02" },
  { role: "user", content: "Summarize the flood risk for District 7 in the next 6 hours.", time: "14:03" },
  { role: "ai", content: "District 7 shows a 78% probability of moderate-to-severe flooding within 6 hours. Riverside sensor R-04 recorded +42cm in 90 minutes. Recommended: pre-position 2 rescue units at Grid B-14 and issue a Level 2 advisory to 12,400 residents.", time: "14:03" },
];

const suggestions = [
  "Draft an ICS-201 for the wildfire on Ridgeline North",
  "Which regions have the highest surge in citizen reports?",
  "Predict shelter capacity needs for the next 12 hours",
];

function ChatPage() {
  const [messages] = useState<Msg[]>(seed);
  const [draft, setDraft] = useState("");

  return (
    <div className="mx-auto flex h-[calc(100vh-8rem)] max-w-5xl flex-col">
      <PageHeader
        eyebrow="AI Copilot"
        title="ResQAI Chat"
        description="Natural-language access to every signal, model, and workflow."
        actions={<Badge variant="secondary" className="gap-1.5"><span className="h-2 w-2 rounded-full bg-success" />Model v2.4</Badge>}
      />

      <div className="card-elevated flex min-h-0 flex-1 flex-col overflow-hidden">
        <div className="flex-1 space-y-6 overflow-y-auto p-6">
          {messages.map((m, i) => (
            <div key={i} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${m.role === "ai" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`}>
                {m.role === "ai" ? <Bot className="h-4 w-4" /> : <UserIcon className="h-4 w-4" />}
              </div>
              <div className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm ${m.role === "ai" ? "bg-muted text-foreground" : "bg-primary text-primary-foreground"}`}>
                <p className="leading-relaxed">{m.content}</p>
                <div className={`mt-1 text-[10px] ${m.role === "ai" ? "text-muted-foreground" : "text-primary-foreground/70"}`}>{m.time}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-border p-4">
          <div className="mb-3 flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => setDraft(s)}
                className="rounded-full border border-border bg-muted/40 px-3 py-1 text-xs text-muted-foreground transition hover:bg-muted"
              >
                <Sparkles className="mr-1 inline h-3 w-3" />{s}
              </button>
            ))}
          </div>
          <div className="relative">
            <Textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ask ResQAI Copilot…"
              className="min-h-[60px] resize-none rounded-xl pr-24"
            />
            <div className="absolute bottom-2 right-2 flex items-center gap-1">
              <Button size="icon" variant="ghost" className="h-8 w-8"><Paperclip className="h-4 w-4" /></Button>
              <Button size="icon" variant="ghost" className="h-8 w-8"><Radio className="h-4 w-4" /></Button>
              <Button size="icon" className="h-8 w-8"><Send className="h-4 w-4" /></Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
