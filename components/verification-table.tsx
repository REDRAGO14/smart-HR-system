"use client"

import * as React from "react"
import { CheckCircle2, AlertTriangle, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import { type Candidate } from "./candidate-sheet"

interface VerificationTableProps {
  data: Candidate[]
  isLoading?: boolean
  onCandidateClick: (candidate: Candidate) => void
}

export function VerificationTable({ data, isLoading, onCandidateClick }: VerificationTableProps) {
  if (isLoading) {
    return (
      <div className="rounded-xl border border-white/10 bg-black/20 overflow-hidden">
        <Table>
          <TableHeader className="bg-white/5">
            <TableRow className="border-white/10 hover:bg-transparent">
              <TableHead className="text-zinc-400">Candidate</TableHead>
              <TableHead className="text-zinc-400">Match Score</TableHead>
              <TableHead className="text-zinc-400">Truth Score</TableHead>
              <TableHead className="text-zinc-400">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array.from({ length: 5 }).map((_, i) => (
              <TableRow key={i} className="border-white/5">
                <TableCell><Skeleton className="h-4 w-32 bg-white/10" /></TableCell>
                <TableCell><Skeleton className="h-2 w-24 bg-white/10" /></TableCell>
                <TableCell><Skeleton className="h-6 w-16 bg-white/10" /></TableCell>
                <TableCell><Skeleton className="h-4 w-12 bg-white/10" /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-white/10 bg-black/20 overflow-hidden shadow-sm">
      <Table>
        <TableHeader className="bg-white/5 border-b border-white/10">
          <TableRow className="border-white/10 hover:bg-transparent">
            <TableHead className="text-zinc-400 h-10">Candidate</TableHead>
            <TableHead className="text-zinc-400 h-10">Match Score</TableHead>
            <TableHead className="text-zinc-400 h-10">Truth Score</TableHead>
            <TableHead className="hidden md:table-cell text-zinc-400 h-10">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((row) => (
            <TableRow 
              key={row.id}
              onClick={() => onCandidateClick(row)}
              className="cursor-pointer border-white/5 bg-transparent transition-colors hover:bg-white/5 group"
            >
              <TableCell className="font-medium text-white">
                <div>
                  <div className="group-hover:text-primary transition-colors">{row.name}</div>
                  <div className="text-xs text-zinc-500 font-normal">{row.role}</div>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Progress value={row.matchScore} className="h-1.5 w-24 bg-white/10" />
                  <span className="text-xs font-mono text-zinc-400">{row.matchScore}%</span>
                </div>
              </TableCell>
              <TableCell>
                <Badge
                  variant={
                    row.truthScore > 80 ? "success" : row.truthScore > 50 ? "warning" : "destructive"
                  }
                  className="bg-opacity-20 font-mono shadow-none"
                >
                  {row.truthScore}%
                </Badge>
              </TableCell>
              <TableCell className="hidden md:table-cell">
                <div className="flex items-center gap-2">
                  {row.status === "verified" ? (
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                  ) : row.status === "flagged" ? (
                    <AlertTriangle className="h-4 w-4 text-red-500" />
                  ) : (
                    <Clock className="h-4 w-4 text-yellow-500" />
                  )}
                  <span className={cn(
                    "text-xs capitalize",
                    row.status === "verified" ? "text-green-500/80" : 
                    row.status === "flagged" ? "text-red-500/80" : "text-yellow-500/80"
                  )}>
                    {row.status}
                  </span>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
