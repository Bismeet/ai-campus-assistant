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
  Settings
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export default function Dashboard() {
  const [isZenMode, setIsZenMode] = React.useState(false);

  return (
    <div className="flex min-h-screen bg-[#09090b] text-foreground transition-all duration-500">
      {/* Sidebar - Hidden in Zen Mode */}
      {!isZenMode && <Sidebar className="hidden md:flex" />}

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
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-muted-foreground text-sm cursor-pointer hover:bg-white/10 transition-colors">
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
              className="h-9 w-9 text-muted-foreground hover:bg-white/10 relative"
            >
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-[#09090b]" />
            </Button>

            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setIsZenMode(true)}
              className="hidden sm:flex items-center gap-2 bg-white/5 border-white/10 hover:bg-white/10"
            >
              <Maximize2 size={16} />
              Zen Mode
            </Button>
            
            <div className="w-9 h-9 rounded-full nebula-gradient p-[1px]">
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
                className="bg-white/10 border-white/10 backdrop-blur-md gap-2"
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
                <Button className="nebula-gradient text-white border-0 shadow-lg shadow-primary/20 hover:scale-105 transition-transform active:scale-95">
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
              "space-y-6",
              !isZenMode ? "lg:col-span-2" : "max-w-4xl mx-auto w-full"
            )}>
              <div className="h-[600px]">
                <StudyAssistant />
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
                    <Button variant="secondary" size="sm" className="w-full bg-white/5 hover:bg-white/10 text-xs">
                      View All Achievements
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 glass-card backdrop-blur-2xl border-t border-white/10 flex items-center justify-around z-50">
        <Button variant="ghost" size="icon" className="text-primary"><LayoutGrid size={24} /></Button>
        <Button variant="ghost" size="icon" className="text-muted-foreground"><Brain size={24} /></Button>
        <Button variant="ghost" size="icon" className="text-muted-foreground"><Zap size={24} /></Button>
        <Button variant="ghost" size="icon" className="text-muted-foreground"><Settings size={24} /></Button>
      </nav>
    </div>
  );
}
