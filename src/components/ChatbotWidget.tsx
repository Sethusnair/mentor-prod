import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

type Msg = { from: "bot" | "user"; text: string };

const QUICK = [
  "What courses do you offer?",
  "How much do courses cost?",
  "Do you offer online classes?",
  "Book a Free Demo Class",
  "Contact Support",
];

const ANSWERS: Record<string, string> = {
  "What courses do you offer?":
    "We offer School Tuition (CBSE, ICSE, State Board, IGCSE, IB) for Class 1 to +2, Higher Secondary streams (Science, Commerce, Humanities), Language Programs (Malayalam, English, Hindi, Arabic, Sanskrit), IELTS / TOEFL / PTE / OET coaching, and Entrance Coaching for NEET, JEE & KEAM.",
  "How much do courses cost?":
    "Course fees vary by program and class. Please share your details on the Contact page or chat on WhatsApp and our counsellor will send you the latest fee structure.",
  "Do you offer online classes?":
    "Yes — all our classes are live, interactive online sessions with recorded backups, available for students in India, UAE, Kuwait, Oman and Qatar.",
  "Book a Free Demo Class":
    "Awesome! Tap the WhatsApp button below or visit the Contact page to book your free demo class.",
  "Contact Support":
    "Our support team is available 24×7. Tap WhatsApp below to chat instantly or call +91 8547410964.",
};

export function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { from: "bot", text: "Hi! I'm Mentor Assistant. How can I help you today?" },
  ]);
  const [input, setInput] = useState("");

  const send = (text: string) => {
    if (!text.trim()) return;
    const reply = ANSWERS[text] ?? "I'm not sure about that — please connect with our team on WhatsApp for a detailed answer.";
    setMessages((m) => [...m, { from: "user", text }, { from: "bot", text: reply }]);
    setInput("");
  };

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground shadow-elegant transition-smooth hover:scale-105"
        aria-label="Open Mentor Assistant"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-5 z-50 flex h-[480px] w-[92vw] max-w-sm flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-elegant">
          <div className="bg-gradient-primary px-4 py-3 text-primary-foreground">
            <div className="font-display font-semibold">Mentor Assistant</div>
            <div className="text-xs opacity-90">Online • We typically reply instantly</div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-muted/40 px-3 py-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${m.from === "user" ? "bg-primary text-primary-foreground" : "bg-card text-foreground shadow-soft"}`}>
                  {m.text}
                </div>
              </div>
            ))}
            <div className="flex flex-wrap gap-2 pt-1">
              {QUICK.map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="rounded-full border border-primary/30 bg-background px-3 py-1 text-xs text-primary hover:bg-accent transition-smooth"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-border bg-card p-2">
            <a
              href="https://wa.me/918547410964"
              target="_blank"
              rel="noreferrer"
              className="mb-2 block rounded-md bg-success py-2 text-center text-sm font-semibold text-success-foreground hover:opacity-95 transition-smooth"
            >
              Connect via WhatsApp
            </a>
            <form
              onSubmit={(e) => { e.preventDefault(); send(input); }}
              className="flex items-center gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message…"
                className="flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
              <Button type="submit" size="icon" className="bg-primary text-primary-foreground"><Send className="h-4 w-4" /></Button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
