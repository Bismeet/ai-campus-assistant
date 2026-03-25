"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, BookOpen, Clock, Zap } from "lucide-react"

const stats = [
  {
    title: "Course Progress",
    value: "74%",
    description: "+12% from last week",
    icon: BookOpen,
    color: "text-blue-400",
    bg: "bg-blue-400/10"
  },
  {
    title: "Study Streak",
    value: "12 Days",
    description: "Personal record!",
    icon: Zap,
    color: "text-orange-400",
    bg: "bg-orange-400/10"
  },
  {
    title: "Total Hours",
    value: "148h",
    description: "24.5h this month",
    icon: Clock,
    color: "text-purple-400",
    bg: "bg-purple-400/10"
  },
  {
    title: "Mastery Level",
    value: "Lvl 8",
    description: "Advancing to Pro",
    icon: TrendingUp,
    color: "text-green-400",
    bg: "bg-green-400/10"
  }
]

export function StatsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="glass-card border-white/5 hover:border-white/20 transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              {stat.title}
            </CardTitle>
            <div className={`${stat.bg} p-2 rounded-lg`}>
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold tracking-tight mb-1">{stat.value}</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <span className="text-green-400 font-medium">↑</span> {stat.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
