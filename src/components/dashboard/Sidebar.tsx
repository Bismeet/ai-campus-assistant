
"use client"

import * as React from "react"
import { 
  BookOpen, 
  Brain, 
  LayoutDashboard, 
  Settings, 
  TrendingUp, 
  Cloud,
  Search,
  Zap,
  ChevronLeft,
  ChevronRight,
  LogOut
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { 
  Tooltip, 
  TooltipContent, 
  TooltipProvider, 
  TooltipTrigger 
} from "@/components/ui/tooltip"

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  isActive?: boolean;
  isCollapsed: boolean;
  onClick?: () => void;
}

const SidebarItem = ({ icon: Icon, label, isActive, isCollapsed, onClick }: SidebarItemProps) => {
  return (
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            onClick={onClick}
            className={cn(
              "flex items-center gap-3 w-full p-2 rounded-lg transition-all duration-200 group relative",
              isActive 
                ? "bg-primary/10 text-primary border border-primary/20" 
                : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
            )}
          >
            <Icon className={cn("w-5 h-5 shrink-0", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} strokeWidth={2} />
            {!isCollapsed && <span className="text-sm font-medium">{label}</span>}
            {isActive && !isCollapsed && (
              <div className="absolute right-2 w-1 h-1 rounded-full bg-primary" />
            )}
          </button>
        </TooltipTrigger>
        {isCollapsed && (
          <TooltipContent side="right">
            {label}
          </TooltipContent>
        )}
      </Tooltip>
    </TooltipProvider>
  )
}

interface SidebarProps {
  className?: string;
  onNavigate?: (item: string) => void;
}

export function Sidebar({ className, onNavigate }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = React.useState(false);
  const [activeItem, setActiveItem] = React.useState("Dashboard");

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard" },
    { icon: Brain, label: "AI Brain" },
    { icon: BookOpen, label: "Subjects" },
    { icon: TrendingUp, label: "Analytics" },
    { icon: Zap, label: "Exam Mode" },
    { icon: Settings, label: "Settings" },
  ];

  const handleItemClick = (label: string) => {
    setActiveItem(label);
    if (label !== "Dashboard" && onNavigate) {
      onNavigate(label);
    }
  };

  return (
    <aside 
      className={cn(
        "fixed left-0 top-0 h-screen glass-card z-40 transition-all duration-300 flex flex-col",
        isCollapsed ? "w-[70px]" : "w-64",
        className
      )}
    >
      <div className="p-4 flex items-center justify-between border-b border-white/10">
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg nebula-gradient flex items-center justify-center shadow-lg">
              <Zap className="text-white w-5 h-5 fill-white" />
            </div>
            <span className="font-bold text-lg tracking-tight text-nebula">NebulaLearn</span>
          </div>
        )}
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="h-8 w-8 hover:bg-white/10"
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-1">
        <div className="mb-4">
          <Button 
            variant="outline" 
            className={cn(
              "w-full bg-white/5 border-white/10 text-muted-foreground justify-start gap-3 h-10 px-3",
              isCollapsed && "px-2 justify-center"
            )}
          >
            <Search size={18} />
            {!isCollapsed && <span className="text-xs">Quick Search (⌘K)</span>}
          </Button>
        </div>
        
        {navItems.map((item) => (
          <SidebarItem
            key={item.label}
            icon={item.icon}
            label={item.label}
            isActive={activeItem === item.label}
            isCollapsed={isCollapsed}
            onClick={() => handleItemClick(item.label)}
          />
        ))}
      </div>

      <div className="p-4 space-y-4 border-t border-white/10">
        <div className={cn(
          "flex items-center gap-2 px-2 py-1.5 rounded-full bg-green-500/10 text-green-500",
          isCollapsed ? "justify-center px-0 w-8 h-8 mx-auto" : ""
        )}>
          <Cloud size={14} className={cn(isCollapsed ? "w-4 h-4" : "")} />
          {!isCollapsed && <span className="text-[10px] font-bold uppercase tracking-wider">Cloud Sync Connected</span>}
        </div>

        <div className={cn("flex items-center gap-3", isCollapsed ? "justify-center" : "")}>
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
            <span className="text-xs font-bold text-primary">JD</span>
          </div>
          {!isCollapsed && (
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium truncate">Jane Doe</p>
              <p className="text-xs text-muted-foreground truncate">jane@nebula.learn</p>
            </div>
          )}
          {!isCollapsed && (
            <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-red-500/10 hover:text-red-500">
              <LogOut size={16} />
            </Button>
          )}
        </div>
      </div>
    </aside>
  );
}
