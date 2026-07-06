import { createFileRoute } from '@tanstack/react-router';
import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { aiChat } from "@/lib/api";

// 1. Tells TanStack Router to generate the page
export const Route = createFileRoute('/_app/chat')({
  component: Chat,
});

// 2. The standard component logic
function Chat() {
  const [messages, setMessages] = useState([
    {
      id: '1',
      role: 'model',
      content: "Hello! I am your ResQAI Emergency Copilot. I can provide real-time guidance on natural disasters, evacuations, and safety protocols. How can I assist you right now?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessageContent = input.trim();
    setInput("");
    setIsLoading(true);

    const userMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: userMessageContent,
      timestamp: new Date()
    };
    
    // @ts-ignore - bypassing strict type for quick implementation
    setMessages((prev) => [...prev, userMessage]);

    try {
      const backendHistory = messages.map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      const data = await aiChat(userMessageContent, backendHistory);

      const aiMessage = {
        id: crypto.randomUUID(),
        role: 'model',
        content: data.reply,
        timestamp: new Date()
      };

      // @ts-ignore
      setMessages((prev) => [...prev, aiMessage]);

      // Fallback for recommendations without toast
      if (data.recommendations && data.recommendations.length > 0) {
        console.log(`Action item: ${data.recommendations[0]}`);
      }

    } catch (error) {
      console.error("API Communication Error:", error);
      alert("Connection Failed: Could not reach the ResQAI backend server. Please verify Uvicorn is up.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] max-w-4xl mx-auto p-4 space-y-4">
      {/* Header Banner */}
      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-xl border">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Bot className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold flex items-center gap-2">
              ResQAI Copilot <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500" />
            </h2>
            <p className="text-xs text-muted-foreground">Connected to live Gemini Analysis Engine</p>
          </div>
        </div>
        <Badge variant="outline" className="text-emerald-500 border-emerald-500 bg-emerald-500/5 animate-pulse">
          Live Connection
        </Badge>
      </div>

      {/* Main Chat Display Area */}
      <ScrollArea className="flex-1 p-4 border rounded-xl bg-card">
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-[80%] ${
                msg.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
              }`}
            >
              <div className={`p-2 h-8 w-8 rounded-lg shrink-0 flex items-center justify-center ${
                msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted border'
              }`}>
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              
              <div className={`p-3 rounded-xl text-sm ${
                msg.role === 'user' 
                  ? 'bg-primary text-primary-foreground rounded-tr-none' 
                  : 'bg-muted rounded-tl-none whitespace-pre-wrap'
              }`}>
                {msg.content}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-3 max-w-[80%] mr-auto">
              <div className="p-2 h-8 w-8 rounded-lg bg-muted border flex items-center justify-center animate-pulse">
                <Bot className="w-4 h-4" />
              </div>
              <div className="p-3 bg-muted rounded-xl rounded-tl-none text-sm text-muted-foreground flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Copilot is thinking...
              </div>
            </div>
          )}
          <div ref={scrollRef} />
        </div>
      </ScrollArea>

      {/* Input Form Footer */}
      <form onSubmit={handleSendMessage} className="flex gap-2">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask for safety guidelines, evacuation routes, or crisis support..."
          disabled={isLoading}
          className="flex-1"
        />
        <Button type="submit" disabled={isLoading || !input.trim()}>
          <Send className="w-4 h-4" />
        </Button>
      </form>
    </div>
  );
}