"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { UploadCloud, File, X, CheckCircle2 } from "lucide-react"

import { cn } from "@/lib/utils"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"

export function PdfDropzone() {
  const [isDragging, setIsDragging] = React.useState(false)
  const [files, setFiles] = React.useState<File[]>([])
  const [isProcessing, setIsProcessing] = React.useState(false)
  const [progress, setProgress] = React.useState(0)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const droppedFiles = Array.from(e.dataTransfer.files).filter(f => f.type === "application/pdf")
    if (droppedFiles.length) {
      setFiles(prev => [...prev, ...droppedFiles])
      simulateProcessing()
    }
  }

  const simulateProcessing = () => {
    setIsProcessing(true)
    setProgress(0)
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => setIsProcessing(false), 500)
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index))
  }

  return (
    <div className="flex flex-col gap-6">
      <motion.div
        className={cn(
          "relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-12 text-center transition-colors",
          isDragging
            ? "border-primary bg-primary/10 shadow-[0_0_30px_rgba(100,100,255,0.2)]"
            : "border-white/10 bg-white/5 hover:bg-white/10"
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        animate={isDragging ? { scale: 1.02 } : { scale: 1 }}
        whileHover={{ scale: 1.01 }}
      >
        <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-0 mix-blend-screen transition-opacity duration-500 group-hover:opacity-100" />
        
        {isDragging && (
          <motion.div
            layoutId="pulse"
            className="absolute inset-0 z-0 rounded-2xl border-2 border-primary/50"
            initial={{ opacity: 0, scale: 1 }}
            animate={{ opacity: 1, scale: 1.05 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        )}

        <div className="relative z-10 flex flex-col items-center">
          <div className="mb-4 rounded-full bg-white/5 p-4 shadow-inner">
            <UploadCloud className={cn("h-8 w-8", isDragging ? "text-primary" : "text-zinc-400")} />
          </div>
          <p className="mb-2 text-lg font-medium text-white">
            Drop your PDF resumes here
          </p>
          <p className="text-sm text-zinc-400">
            Support for multiple files to batch analyze
          </p>
        </div>
      </motion.div>

      <AnimatePresence>
        {files.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex flex-col gap-3"
          >
            {files.map((file, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 p-3 pr-4 shadow-sm backdrop-blur-sm"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="rounded p-2 bg-primary/10 text-primary">
                    <File className="h-4 w-4" />
                  </div>
                  <div className="flex flex-col truncate">
                    <span className="truncate text-sm font-medium text-white">
                      {file.name}
                    </span>
                    <span className="text-xs text-zinc-500">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  {isProcessing ? (
                    <div className="flex items-center gap-2 w-24">
                      <Progress value={progress} className="h-1.5" />
                      <span className="text-xs text-zinc-500 w-8 text-right">{progress}%</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-green-500">
                      <CheckCircle2 className="h-4 w-4" />
                      <span className="text-xs font-medium">Ready</span>
                    </div>
                  )}
                  <button
                    onClick={() => removeFile(i)}
                    className="rounded p-1 text-zinc-500 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
