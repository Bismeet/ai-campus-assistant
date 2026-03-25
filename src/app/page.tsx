
"use client"

import * as React from "react"
import { Sidebar } from "@/components/dashboard/Sidebar"
import { StatsGrid } from "@/components/dashboard/StatsGrid"
import { StudyAssistant } from "@/components/dashboard/StudyAssistant"
import { ContributionHeatmap } from "@/components/dashboard/ContributionHeatmap"
import { SubjectMastery } from "@/components/dashboard/SubjectMastery"
import { Button } from "@/components/ui/button"
import { 
  Bell, 
  Command, 
  Maximize2, 
  Zap,
  LayoutGrid,
  Sparkles,
  Brain,
  Settings,
  GripVertical,
  BookOpen,
  TrendingUp,
  History,
  ShieldCheck,
  User,
  BellRing
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Progress } from "@/components/ui/progress"

export default function Dashboard() {
  const [isZenMode, setIsZenMode] = React.useState(false);
  const [activeWindow, setActiveWindow] = React.useState<string | null>(null);
  const { toast } = useToast();
  
  // Basic dragging state for the Study Assistant
  const [assistantOffset, setAssistantOffset] = React.useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = React.useState(false);
  const dragRef = React.useRef<{ startX: number; startY: number } | null>(null);

  const handleDragStart = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragRef.current = {
      startX: e.clientX - assistantOffset.x,
      startY: e.clientY - assistantOffset.y
    };
  };

  const handleDragMove = React.useCallback((e: MouseEvent) => {
    if (!isDragging || !dragRef.current) return;
    setAssistantOffset({
      x: e.clientX - dragRef.current.startX,
      y: e.clientY - dragRef.current.startY
    });
  }, [isDragging]);

  const handleDragEnd = React.useCallback(() => {
    setIsDragging(false);
    dragRef.current = null;
  }, []);

  React.useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleDragMove);
      window.addEventListener('mouseup', handleDragEnd);
    }
    return () => {
      window.removeEventListener('mousemove', handleDragMove);
      window.removeEventListener('mouseup', handleDragEnd);
    };
  }, [isDragging, handleDragMove, handleDragEnd]);

  const handleStudyStart = () => {
    toast({
      title: "Session Started",
      description: "Good luck with your study session! Focus mode is active.",
    });
  };

  const handleAchievementClick = () => {
    toast({
      title: "Achievements",
      description: "Syncing your latest badges from the cloud...",
    });
  };

  return (
    <div className="flex min-h-screen bg-[#09090b] text-foreground transition-all duration-500 overflow-x-hidden">
      {/* Sidebar - Hidden in Zen Mode */}
      {!isZenMode && <Sidebar className="hidden md:flex" onNavigate={(item) => setActiveWindow(item)} />}

      <main className={cn(
        "flex-1 flex flex-col min-w-0 transition-all duration-500",
        !isZenMode && "md:pl-64"
      )}>
        {/* Navbar */}
        <header className={cn(
          "sticky top-0 z-30 px-6 h-16 flex items-center justify-between border-b border-white/10 glass-card backdrop-blur-xl transition-all duration-500",
          isZenMode && "opacity-0 -translate-y-full pointer-events-none"
        )}>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 md:hidden">
               <div className="w-8 h-8 rounded-lg nebula-gradient flex items-center justify-center">
                <Zap className="text-white w-4 h-4 fill-white" />
              </div>
              <span className="font-bold tracking-tight text-nebula">NL</span>
            </div>
            <div 
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-muted-foreground text-sm cursor-pointer hover:bg-white/10 transition-colors active:scale-95"
              onClick={() => toast({ title: "Command Search", description: "Search interface coming soon." })}
            >
              <Command size={14} />
              <span>Search subjects...</span>
              <Badge variant="outline" className="ml-2 border-white/20 text-[10px] h-4 px-1 leading-none">⌘K</Badge>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-3 mr-4 text-xs font-medium text-muted-foreground">
              <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-green-500/10 text-green-400">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                Live Sync
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-blue-500/10 text-blue-400">
                <Sparkles size={12} />
                AI Online
              </div>
            </div>
            
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-9 w-9 text-muted-foreground hover:bg-white/10 relative active:scale-90"
              onClick={() => toast({ title: "Notifications", description: "You have no new notifications." })}
            >
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-[#09090b]" />
            </Button>

            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setIsZenMode(true)}
              className="hidden sm:flex items-center gap-2 bg-white/5 border-white/10 hover:bg-white/10 active:scale-95"
            >
              <Maximize2 size={16} />
              Zen Mode
            </Button>
            
            <div className="w-9 h-9 rounded-full nebula-gradient p-[1px] cursor-pointer active:scale-90 hover:opacity-80 transition-all">
              <div className="w-full h-full rounded-full bg-[#09090b] flex items-center justify-center p-0.5 overflow-hidden">
                <img src="https://picsum.photos/seed/nebula-user/64/64" alt="User" className="w-full h-full rounded-full object-cover" />
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className={cn(
          "flex-1 p-6 space-y-6 max-w-[1600px] mx-auto w-full transition-all duration-500",
          isZenMode ? "max-w-4xl py-12" : ""
        )}>
          {/* Zen Mode Exit Toggle - Floats when hidden */}
          {isZenMode && (
            <div className="fixed top-6 right-6 z-50 animate-fade-in">
              <Button 
                variant="outline" 
                onClick={() => setIsZenMode(false)}
                className="bg-white/10 border-white/10 backdrop-blur-md gap-2 active:scale-95"
              >
                <LayoutGrid size={16} />
                Exit Zen Mode
              </Button>
            </div>
          )}

          {/* Top Section - Welcome & Quick Stats */}
          {!isZenMode && (
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 animate-slide-up">
              <div>
                <h1 className="text-3xl font-bold tracking-tight mb-1">Welcome back, Jane</h1>
                <p className="text-muted-foreground">You have 3 exams approaching. Let's get focused.</p>
              </div>
              <div className="flex items-center gap-2">
                <Button 
                  onClick={handleStudyStart}
                  className="nebula-gradient text-white border-0 shadow-lg shadow-primary/20 hover:scale-105 transition-transform active:scale-95"
                >
                  Start Study Session
                </Button>
              </div>
            </div>
          )}

          {!isZenMode && <StatsGrid />}

          {/* Main Workspace Section */}
          <div className={cn(
            "grid grid-cols-1 gap-6",
            !isZenMode ? "lg:grid-cols-3" : ""
          )}>
            <div className={cn(
              "space-y-6 relative",
              !isZenMode ? "lg:col-span-2" : "max-w-4xl mx-auto w-full"
            )}>
              <div 
                className={cn(
                  "h-[600px] transition-transform duration-75",
                  isDragging ? "z-50 cursor-grabbing scale-[1.01] shadow-2xl" : "z-10"
                )}
                style={{
                  transform: `translate(${assistantOffset.x}px, ${assistantOffset.y}px)`
                }}
              >
                <div 
                  className="absolute top-4 left-1/2 -translate-x-1/2 z-50 opacity-0 group-hover:opacity-100 transition-opacity bg-white/10 rounded-full px-2 py-1 cursor-grab active:cursor-grabbing hover:bg-white/20"
                  onMouseDown={handleDragStart}
                  title="Drag to move assistant"
                >
                  <GripVertical className="w-4 h-4 text-muted-foreground" />
                </div>
                <StudyAssistant onDragStart={handleDragStart} isDragging={isDragging} />
              </div>
            </div>

            {!isZenMode && (
              <div className="space-y-6 animate-slide-up [animation-delay:0.2s]">
                <SubjectMastery />
                <ContributionHeatmap />
                
                <div className="glass-card rounded-xl p-5 border-white/5 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-8 nebula-gradient opacity-10 blur-3xl -mr-4 -mt-4 group-hover:opacity-20 transition-opacity" />
                  <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                    <Zap size={16} className="text-primary fill-primary/20" /> Next Milestone
                  </h4>
                  <div className="space-y-4">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-muted-foreground">Deep Learning Master</span>
                      <span className="font-bold">85%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full nebula-gradient w-[85%] rounded-full shadow-[0_0_15px_rgba(139,92,246,0.3)]" />
                    </div>
                    <p className="text-[10px] text-muted-foreground leading-relaxed">
                      Complete 2 more quizzes to unlock the "Neural Architect" badge and advance to Level 9.
                    </p>
                    <Button 
                      onClick={handleAchievementClick}
                      variant="secondary" 
                      size="sm" 
                      className="w-full bg-white/5 hover:bg-white/10 text-xs active:scale-95"
                    >
                      View All Achievements
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Modal Windows for Navigation */}
      <Dialog open={!!activeWindow} onOpenChange={(open) => !open && setActiveWindow(null)}>
        <DialogContent className="max-w-2xl bg-[#09090b] border-white/10 text-foreground overflow-hidden">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl font-bold">
              {activeWindow === 'Subjects' && <BookOpen className="text-primary" />}
              {activeWindow === 'AI Brain' && <Brain className="text-purple-400" />}
              {activeWindow === 'Analytics' && <TrendingUp className="text-blue-400" />}
              {activeWindow === 'Exam Mode' && <Zap className="text-orange-400" />}
              {activeWindow === 'Settings' && <Settings className="text-muted-foreground" />}
              {activeWindow}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              {activeWindow === 'Subjects' && "Explore your current courses and progress."}
              {activeWindow === 'AI Brain' && "Configure your personalized AI learning engine."}
              {activeWindow === 'Analytics' && "Deep dive into your performance metrics."}
              {activeWindow === 'Exam Mode' && "Simulate test environments and track readiness."}
              {activeWindow === 'Settings' && "Manage your account, privacy, and preferences."}
            </DialogDescription>
          </DialogHeader>

          <ScrollArea className="max-h-[60vh] mt-4 pr-4">
            <div className="space-y-4 py-2">
              {activeWindow === 'Subjects' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {['Quantum Physics', 'Calculus III', 'Microbiology', 'World History', 'Adv. Algorithms', 'Modern Literature'].map((subject) => (
                    <div key={subject} className="p-4 rounded-lg bg-white/5 border border-white/5 hover:border-primary/20 transition-all cursor-pointer group">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium group-hover:text-primary transition-colors">{subject}</span>
                        <Badge variant="outline" className="text-[10px] h-4">Level {Math.floor(Math.random() * 10) + 1}</Badge>
                      </div>
                      <Progress value={Math.random() * 100} className="h-1.5" />
                    </div>
                  ))}
                </div>
              )}

              {activeWindow === 'AI Brain' && (
                <div className="space-y-6">
                  <div className="p-4 rounded-xl nebula-gradient/10 border border-white/10">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Sparkles size={16} className="text-primary" /> Model Intelligence
                    </h4>
                    <p className="text-sm text-muted-foreground mb-4">Gemini 1.5 Flash is currently powering your insights. Memory persistence is set to 90 days.</p>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="bg-white/5 text-xs">Retrain on Notes</Button>
                      <Button variant="outline" size="sm" className="bg-white/5 text-xs">Clear Context</Button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                      <p className="text-xs text-muted-foreground uppercase font-bold mb-1">Knowledge Sync</p>
                      <p className="text-xl font-bold">1,240 <span className="text-xs font-normal">nodes</span></p>
                    </div>
                    <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                      <p className="text-xs text-muted-foreground uppercase font-bold mb-1">Logic Depth</p>
                      <p className="text-xl font-bold">98.2%</p>
                    </div>
                  </div>
                </div>
              )}

              {activeWindow === 'Analytics' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                        <TrendingUp className="text-green-500" size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">Weekly Efficiency</p>
                        <p className="text-xs text-muted-foreground">+14.2% vs last week</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-primary">Full Report</Button>
                  </div>
                  <SubjectMastery />
                </div>
              )}

              {activeWindow === 'Exam Mode' && (
                <div className="grid gap-4">
                  <div className="p-6 rounded-2xl bg-orange-500/10 border border-orange-500/20 text-center">
                    <Zap className="mx-auto text-orange-400 mb-2" size={32} />
                    <h4 className="text-lg font-bold">Ready for the Finals?</h4>
                    <p className="text-sm text-muted-foreground mb-4">Simulate a high-pressure environment with no distractions and real-time clock tracking.</p>
                    <Button className="bg-orange-500 hover:bg-orange-600 text-white w-full">Launch Simulator</Button>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Recent Mock Tests</p>
                    {[
                      { name: 'Physics Unit 4', score: '92%' },
                      { name: 'Linear Algebra', score: '88%' }
                    ].map((test, i) => (
                      <div key={i} className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/5">
                        <span className="text-sm">{test.name}</span>
                        <span className="font-mono text-primary">{test.score}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeWindow === 'Settings' && (
                <div className="space-y-1">
                  {[
                    { icon: User, label: 'Profile Information', desc: 'Update your display name and avatar' },
                    { icon: ShieldCheck, label: 'Security & Privacy', desc: 'Manage passwords and encryption' },
                    { icon: BellRing, label: 'Notifications', desc: 'Custom soundscapes and reminders' },
                    { icon: History, label: 'Study History', desc: 'Export or purge your session data' }
                  ].map((setting, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 hover:bg-white/5 rounded-xl cursor-pointer transition-colors border border-transparent hover:border-white/5 group">
                      <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                        <setting.icon size={20} className="text-muted-foreground group-hover:text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold">{setting.label}</p>
                        <p className="text-xs text-muted-foreground">{setting.desc}</p>
                      </div>
                    </div>
                  ))}
                  <div className="pt-4 mt-4 border-t border-white/10">
                    <Button variant="destructive" className="w-full justify-start gap-2 h-11 bg-red-500/10 hover:bg-red-500/20 text-red-500 border-0">
                      Sign Out from All Devices
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 glass-card backdrop-blur-2xl border-t border-white/10 flex items-center justify-around z-50">
        <Button variant="ghost" size="icon" className="text-primary active:scale-90"><LayoutGrid size={24} /></Button>
        <Button variant="ghost" size="icon" className="text-muted-foreground active:scale-90" onClick={() => setActiveWindow('AI Brain')}><Brain size={24} /></Button>
        <Button variant="ghost" size="icon" className="text-muted-foreground active:scale-90" onClick={() => setActiveWindow('Exam Mode')}><Zap size={24} /></Button>
        <Button variant="ghost" size="icon" className="text-muted-foreground active:scale-90" onClick={() => setActiveWindow('Settings')}><Settings size={24} /></Button>
      </nav>
    </div>
  );
}
