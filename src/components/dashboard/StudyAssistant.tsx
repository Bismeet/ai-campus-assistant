"use client"

import * as React from "react"
import { Send, Sparkles, Plus, Book, Bookmark, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { aiStudyAssistantQuestionAnswering } from "@/ai/flows/ai-study-assistant-question-answering"

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export function StudyAssistant() {
  const [messages, setMessages] = React.useState<Message[]>([
    { role: 'assistant', content: 'Hello! I am your AI Study Assistant. Mention a subject or ask me anything to get started.' }
  ]);
  const [input, setInput] = React.useState('');
  const [isTyping, setIsTyping] = React.useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await aiStudyAssistantQuestionAnswering({ question: input });
      const assistantMessage: Message = { role: 'assistant', content: response.answer };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I encountered an error processing that request." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex h-full gap-4">
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col glass-card rounded-xl overflow-hidden">
        <div className="p-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 nebula-gradient rounded-lg shadow-inner">
              <Sparkles size={18} className="text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-sm">Nebula AI Brain</h3>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> Live Context Enabled
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground"><Info size={16} /></Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground"><Plus size={16} /></Button>
          </div>
        </div>

        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4 max-w-3xl mx-auto">
            {messages.map((msg, idx) => (
              <div key={idx} className={cn(
                "flex gap-3 animate-slide-up",
                msg.role === 'user' ? "flex-row-reverse" : ""
              )}>
                <div className={cn(
                  "w-8 h-8 rounded-lg shrink-0 flex items-center justify-center text-xs font-bold",
                  msg.role === 'assistant' ? "nebula-gradient text-white" : "bg-white/10 text-primary"
                )}>
                  {msg.role === 'assistant' ? <Sparkles size={14} /> : "ME"}
                </div>
                <div className={cn(
                  "px-4 py-2.5 rounded-2xl max-w-[85%] text-sm leading-relaxed",
                  msg.role === 'assistant' 
                    ? "bg-white/5 border border-white/10 rounded-tl-none" 
                    : "bg-primary text-primary-foreground rounded-tr-none shadow-lg shadow-primary/20"
                )}>
                  {msg.content}
                  {msg.role === 'assistant' && msg.content.includes("subject") && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Badge variant="secondary" className="bg-white/10 hover:bg-white/20 cursor-pointer gap-1 px-2 py-0.5 border-white/5">
                        <Book size={12} /> Quantum Physics
                      </Badge>
                      <Badge variant="secondary" className="bg-white/10 hover:bg-white/20 cursor-pointer gap-1 px-2 py-0.5 border-white/5">
                        <Book size={12} /> Calculus III
                      </Badge>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-3 items-center">
                <div className="w-8 h-8 rounded-lg nebula-gradient flex items-center justify-center">
                  <Sparkles size={14} className="text-white" />
                </div>
                <div className="bg-white/5 px-4 py-2 rounded-2xl flex gap-1">
                  <div className="w-1.5 h-1.5 bg-muted-foreground/40 rounded-full animate-bounce" />
                  <div className="w-1.5 h-1.5 bg-muted-foreground/40 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="w-1.5 h-1.5 bg-muted-foreground/40 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="p-4 bg-white/5 border-t border-white/10">
          <div className="relative max-w-3xl mx-auto">
            <Input 
              placeholder="Ask anything or mention @subjects..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="bg-black/40 border-white/10 pr-12 h-11 focus-visible:ring-primary/50"
            />
            <Button 
              size="icon" 
              className="absolute right-1 top-1 h-9 w-9 rounded-lg"
              onClick={handleSend}
              disabled={isTyping}
            >
              <Send size={16} />
            </Button>
          </div>
        </div>
      </div>

      {/* Side Actions Area - "Saved Insights" */}
      <div className="hidden lg:flex w-72 flex-col gap-4">
        <div className="glass-card rounded-xl flex-1 p-4 flex flex-col">
          <h4 className="font-bold text-xs uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
            <Bookmark size={14} /> Saved Insights
          </h4>
          <ScrollArea className="flex-1 -mx-2 px-2">
            <div className="space-y-3">
              {[
                { title: "Schrödinger's Cat Explained", date: "2h ago", color: "border-l-blue-400" },
                { title: "Chain Rule Refresher", date: "Yesterday", color: "border-l-purple-400" },
                { title: "Organic Chem Reaction Map", date: "3d ago", color: "border-l-emerald-400" },
              ].map((item, i) => (
                <div key={i} className={cn(
                  "p-3 rounded-lg bg-white/5 border-l-2 border border-white/5 hover:border-white/20 transition-all cursor-pointer group",
                  item.color
                )}>
                  <p className="text-sm font-medium mb-1 group-hover:text-primary transition-colors">{item.title}</p>
                  <p className="text-[10px] text-muted-foreground uppercase">{item.date}</p>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  )
}
