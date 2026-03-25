
"use client"

import * as React from "react"
import { Send, Sparkles, Plus, Book, Bookmark, Info, GripHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { aiStudyAssistantQuestionAnswering } from "@/ai/flows/ai-study-assistant-question-answering"
import { useToast } from "@/hooks/use-toast"

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface StudyAssistantProps {
  onDragStart?: (e: React.MouseEvent) => void;
  isDragging?: boolean;
}

export function StudyAssistant({ onDragStart, isDragging }: StudyAssistantProps) {
  const [messages, setMessages] = React.useState<Message[]>([
    { role: 'assistant', content: 'Hello! I am your AI Study Assistant. Mention a subject or ask me anything to get started.' }
  ]);
  const [input, setInput] = React.useState('');
  const [isTyping, setIsTyping] = React.useState(false);
  const { toast } = useToast();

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
      toast({
        variant: "destructive",
        title: "Assistant Error",
        description: "Could not connect to the AI brain.",
      });
    } finally {
      setIsTyping(false);
    }
  };

  const handleInsightSave = (title: string) => {
    toast({
      title: "Insight Saved",
      description: `"${title}" has been added to your collection.`,
    });
  };

  return (
    <div className="flex h-full gap-4 group">
      {/* Main Chat Area */}
      <div className={cn(
        "flex-1 flex flex-col glass-card rounded-xl overflow-hidden transition-shadow",
        isDragging && "shadow-2xl border-primary/20"
      )}>
        <div 
          className="p-4 border-b border-white/10 flex items-center justify-between cursor-default select-none"
          onMouseDown={(e) => {
            // Only trigger drag if clicking the header background or specific icon
            if (e.target === e.currentTarget || (e.target as HTMLElement).closest('.drag-handle')) {
              onDragStart?.(e);
            }
          }}
        >
          <div className="flex items-center gap-2 drag-handle">
            <div className="p-2 nebula-gradient rounded-lg shadow-inner">
              <Sparkles size={18} className="text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-sm flex items-center gap-2">
                Nebula AI Brain
                <GripHorizontal className="w-3 h-3 text-muted-foreground/50 lg:hidden" />
              </h3>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> Live Context Enabled
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8 text-muted-foreground active:scale-90"
              onClick={() => toast({ title: "Brain Info", description: "Powered by Gemini 1.5 Flash." })}
            >
              <Info size={16} />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8 text-muted-foreground active:scale-90"
              onClick={() => toast({ title: "New Session", description: "Chat history cleared (visual only)." })}
            >
              <Plus size={16} />
            </Button>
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
                      <Badge 
                        onClick={() => setInput("Tell me about Quantum Physics")}
                        variant="secondary" 
                        className="bg-white/10 hover:bg-white/20 cursor-pointer gap-1 px-2 py-0.5 border-white/5 active:scale-95"
                      >
                        <Book size={12} /> Quantum Physics
                      </Badge>
                      <Badge 
                        onClick={() => setInput("I need help with Calculus III")}
                        variant="secondary" 
                        className="bg-white/10 hover:bg-white/20 cursor-pointer gap-1 px-2 py-0.5 border-white/5 active:scale-95"
                      >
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
              className="absolute right-1 top-1 h-9 w-9 rounded-lg active:scale-90"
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
                <div 
                  key={i} 
                  onClick={() => handleInsightSave(item.title)}
                  className={cn(
                    "p-3 rounded-lg bg-white/5 border-l-2 border border-white/5 hover:border-white/20 transition-all cursor-pointer group active:scale-[0.98]",
                    item.color
                  )}
                >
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
