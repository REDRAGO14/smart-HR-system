"use client"

import * as React from "react"
import { Users, FileCheck2, ShieldAlert } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PdfDropzone } from "@/components/pdf-dropzone"
import { VerificationTable } from "@/components/verification-table"
import { CandidateSheet, type Candidate } from "@/components/candidate-sheet"

const mockData: Candidate[] = [
  {
    id: "1",
    name: "Alex Rivera",
    role: "Senior Frontend Engineer",
    matchScore: 94,
    truthScore: 98,
    status: "verified",
    githubUsername: "alxrvra",
    skills: [
      { name: "React", verified: true },
      { name: "Next.js", verified: true },
      { name: "TypeScript", verified: true },
      { name: "GraphQL", verified: true },
    ],
    issues: [],
  },
  {
    id: "2",
    name: "Sam Chen",
    role: "Backend Developer",
    matchScore: 88,
    truthScore: 42,
    status: "flagged",
    githubUsername: "samc",
    skills: [
      { name: "Node.js", verified: true },
      { name: "PostgreSQL", verified: false },
      { name: "Docker", verified: false },
    ],
    issues: [
      "Claimed 5 years of PostgreSQL experience, but no public repo contains SQL.",
      "Docker mentioned in resume, zero Dockerfiles found in GitHub history.",
    ],
  },
  {
    id: "3",
    name: "Jordan Taylor",
    role: "Fullstack Engineer",
    matchScore: 76,
    truthScore: 85,
    status: "pending",
    githubUsername: "jtaylor",
    skills: [
      { name: "Vue.js", verified: true },
      { name: "Python", verified: true },
      { name: "AWS", verified: false },
    ],
    issues: [
      "Cannot independently verify AWS experience from GitHub data.",
    ],
  },
]

export default function Home() {
  const [selectedCandidate, setSelectedCandidate] = React.useState<Candidate | null>(null)
  const [isSheetOpen, setIsSheetOpen] = React.useState(false)

  const handleRowClick = (candidate: Candidate) => {
    setSelectedCandidate(candidate)
    setIsSheetOpen(true)
  }

  return (
    <div className="flex flex-col gap-8 p-8 max-w-7xl mx-auto">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">Dashboard</h1>
        <p className="text-zinc-400">Overview of candidate verifications and recent activity.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">Total Candidates</CardTitle>
            <Users className="h-4 w-4 text-zinc-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">1,248</div>
            <p className="text-xs text-zinc-500 mt-1">+12% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">Verified</CardTitle>
            <FileCheck2 className="h-4 w-4 text-green-500/70" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">842</div>
            <p className="text-xs text-zinc-500 mt-1">67.4% successful verification rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">Flagged</CardTitle>
            <ShieldAlert className="h-4 w-4 text-red-500/70" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">112</div>
            <p className="text-xs text-zinc-500 mt-1">Requires manual review</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 lg:grid-cols-7">
        <div className="lg:col-span-3 flex flex-col gap-6">
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white">Upload New Resumes</h2>
            <PdfDropzone />
          </div>
        </div>
        
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white">Recent Verifications</h2>
            <VerificationTable 
              data={mockData} 
              onCandidateClick={handleRowClick} 
            />
          </div>
        </div>
      </div>

      <CandidateSheet 
        candidate={selectedCandidate} 
        open={isSheetOpen} 
        onOpenChange={setIsSheetOpen} 
      />
    </div>
  )
}
