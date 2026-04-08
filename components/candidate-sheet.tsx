"use client"

import * as React from "react"
import { GitBranch, CheckCircle2, AlertTriangle, ExternalLink } from "lucide-react"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export interface Candidate {
  id: string
  name: string
  role: string
  matchScore: number
  truthScore: number
  status: "verified" | "flagged" | "pending"
  githubUsername: string
  skills: { name: string; verified: boolean }[]
  issues: string[]
}

interface CandidateSheetProps {
  candidate: Candidate | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CandidateSheet({ candidate, open, onOpenChange }: CandidateSheetProps) {
  if (!candidate) return null

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto border-l-white/10 bg-black/95 backdrop-blur-2xl sm:max-w-md">
        <SheetHeader className="mb-6">
          <div className="flex items-center justify-between mt-4">
            <SheetTitle className="text-2xl text-white">{candidate.name}</SheetTitle>
            <Badge
              variant={candidate.status === "verified" ? "success" : "destructive"}
              className="capitalize ml-2"
            >
              {candidate.status}
            </Badge>
          </div>
          <SheetDescription className="text-zinc-400">
            Applying for {candidate.role}
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-8">
          {/* Match Scores */}
          <div className="space-y-4 rounded-xl border border-white/5 bg-white/5 p-4 shadow-sm">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-400">Job Match Score</span>
                <span className="font-medium text-white">{candidate.matchScore}%</span>
              </div>
              <Progress value={candidate.matchScore} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-400">GitHub Truth Score</span>
                <span className="font-medium text-white">{candidate.truthScore}%</span>
              </div>
              <Progress 
                value={candidate.truthScore} 
                className="h-2 border-none [&>div]:bg-success" 
              />
            </div>
          </div>

          {/* GitHub Integration */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-sm font-medium text-zinc-300">
              <GitBranch className="h-4 w-4" />
              GitHub Verification
            </h3>
            <div className="group rounded-xl border border-white/5 bg-white/5 p-4 transition-colors hover:bg-white/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-zinc-700 to-zinc-600" />
                  <div>
                    <p className="text-sm font-medium text-white">@{candidate.githubUsername}</p>
                    <p className="text-xs text-zinc-500">Connected & Scanned</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-zinc-500 opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            </div>
          </div>

          {/* Skills Breakdown */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-zinc-300">Claimed vs Verified Skills</h3>
            <div className="flex flex-wrap gap-2">
              {candidate.skills.map((skill, i) => (
                <div 
                  key={i}
                  className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 pl-3 pr-2 py-1 text-xs text-white"
                >
                  {skill.name}
                  {skill.verified ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-green-500" />
                  ) : (
                    <AlertTriangle className="h-3.5 w-3.5 text-yellow-500" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* AI Insights & Flags */}
          {candidate.issues && candidate.issues.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-zinc-300">AI Verification Flags</h3>
              <div className="space-y-2">
                {candidate.issues.map((issue, i) => (
                  <div key={i} className="flex gap-3 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-200">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-red-500 mt-0.5" />
                    <p>{issue}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
