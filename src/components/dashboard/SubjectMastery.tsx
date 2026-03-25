"use client"

import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer 
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const data = [
  { subject: 'Physics', A: 120, B: 110, fullMark: 150 },
  { subject: 'Maths', A: 98, B: 130, fullMark: 150 },
  { subject: 'Biology', A: 86, B: 130, fullMark: 150 },
  { subject: 'History', A: 99, B: 100, fullMark: 150 },
  { subject: 'Coding', A: 145, B: 90, fullMark: 150 },
  { subject: 'Lit', A: 65, B: 85, fullMark: 150 },
];

export function SubjectMastery() {
  return (
    <Card className="glass-card border-white/5">
      <CardHeader>
        <CardTitle className="text-sm font-semibold">Subject Mastery Profile</CardTitle>
      </CardHeader>
      <CardContent className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
            <PolarGrid stroke="rgba(255,255,255,0.1)" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#a1a1aa', fontSize: 10 }} />
            <Radar
              name="Student"
              dataKey="A"
              stroke="#8b5cf6"
              fill="#8b5cf6"
              fillOpacity={0.6}
            />
          </RadarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
