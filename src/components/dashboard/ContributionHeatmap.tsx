"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function ContributionHeatmap() {
  // Generate mock data for the heatmap
  const days = Array.from({ length: 52 * 7 }, (_, i) => ({
    intensity: Math.floor(Math.random() * 5), // 0 to 4
  }));

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  return (
    <Card className="glass-card border-white/5">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-semibold flex items-center justify-between">
          Study Consistency
          <span className="text-[10px] font-normal text-muted-foreground uppercase tracking-widest">Past 12 Months</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <div className="flex gap-[13%] text-[9px] text-muted-foreground px-1">
            {months.map(m => <span key={m}>{m}</span>)}
          </div>
          <div className="grid grid-flow-col grid-rows-7 gap-1">
            {days.map((day, i) => (
              <div 
                key={i}
                className={cn(
                  "w-3 h-3 rounded-[2px] transition-colors duration-300",
                  day.intensity === 0 && "bg-white/[0.03]",
                  day.intensity === 1 && "bg-primary/20",
                  day.intensity === 2 && "bg-primary/40",
                  day.intensity === 3 && "bg-primary/70",
                  day.intensity === 4 && "bg-primary"
                )}
                title={`${day.intensity} study sessions`}
              />
            ))}
          </div>
        </div>
        <div className="mt-3 flex items-center justify-end gap-2 text-[10px] text-muted-foreground">
          <span>Less</span>
          <div className="flex gap-1">
            <div className="w-2.5 h-2.5 rounded-[1px] bg-white/[0.03]" />
            <div className="w-2.5 h-2.5 rounded-[1px] bg-primary/20" />
            <div className="w-2.5 h-2.5 rounded-[1px] bg-primary/40" />
            <div className="w-2.5 h-2.5 rounded-[1px] bg-primary/70" />
            <div className="w-2.5 h-2.5 rounded-[1px] bg-primary" />
          </div>
          <span>More</span>
        </div>
      </CardContent>
    </Card>
  )
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}
