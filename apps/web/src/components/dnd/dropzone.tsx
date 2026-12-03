import { UploadCloud } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import { StateMessage } from "@/components/surfaces/state-message"
import { cn } from "@/lib/format"

type DropzoneProps = {
  accept?: string
  multiple?: boolean
  disabled?: boolean
  title?: string
  hint?: string
  buttonLabel?: string
  icon?: React.ElementType
  onFiles: (files: File[]) => void
  className?: string
  children?: React.ReactNode
}

function isFileDrag(event: React.DragEvent<HTMLElement>) {
  return Array.from(event.dataTransfer.types).includes("Files")
}

export function Dropzone({
  accept,
  multiple = true,
  disabled = false,
  title = "Drop files here",
  hint = "Drag files here, or choose them below.",
  buttonLabel = "Choose files",
  icon,
  onFiles,
  className,
  children,
}: DropzoneProps) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const dragDepth = React.useRef(0)
  const [isDragging, setIsDragging] = React.useState(false)

  const openFileDialog = () => {
    if (disabled) return
    if (inputRef.current) inputRef.current.click()
  }

  const handleDragEnter = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    if (disabled) return
    if (!isFileDrag(event)) return
    dragDepth.current += 1
    setIsDragging(true)
  }

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    if (disabled) return
    event.dataTransfer.dropEffect = "copy"
  }

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    if (disabled) return
    dragDepth.current -= 1
    if (dragDepth.current > 0) return
    dragDepth.current = 0
    setIsDragging(false)
  }

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    dragDepth.current = 0
    setIsDragging(false)
    if (disabled) return
    const files = Array.from(event.dataTransfer.files)
    if (files.length > 0) onFiles(files)
  }

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = event.target.files
    if (fileList) {
      const files = Array.from(fileList)
      if (files.length > 0) onFiles(files)
    }
    event.target.value = ""
  }

  return (
    <div
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        "rounded-lg bg-surface transition-colors",
        isDragging && "bg-surface-muted",
        disabled && "pointer-events-none opacity-50",
        className,
      )}>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        tabIndex={-1}
        onChange={handleInputChange}
        className="sr-only"
      />
      {children ?? (
        <StateMessage
          icon={icon ?? UploadCloud}
          title={title}
          description={hint}
          actions={
            <Button variant="secondary" onClick={openFileDialog} disabled={disabled}>
              {buttonLabel}
            </Button>
          }
        />
      )}
    </div>
  )
}
