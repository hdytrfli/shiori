"use client"

import * as Popover from "@radix-ui/react-popover"
import * as React from "react"

import { cn } from "@/lib/format"

const shortcutStyles = cn(
  "hidden h-5 items-center justify-center rounded-md px-2",
  "font-mono text-xs select-none sm:flex",
  "bg-on-dark-soft text-on-dark ring-1 ring-on-dark-soft ring-inset",
  "transition",
)

interface CommandBarProps extends React.PropsWithChildren {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  defaultOpen?: boolean
  disableAutoFocus?: boolean
}

const CommandBar = ({
  open = false,
  onOpenChange,
  defaultOpen = false,
  disableAutoFocus = true,
  children,
}: CommandBarProps) => {
  return (
    <Popover.Root open={open} onOpenChange={onOpenChange} defaultOpen={defaultOpen}>
      <Popover.Anchor className={cn("fixed inset-x-0 bottom-8 mx-auto flex w-fit items-center")} />
      <Popover.Portal>
        <Popover.Content
          side="top"
          sideOffset={0}
          onOpenAutoFocus={(e) => {
            if (disableAutoFocus) e.preventDefault()
          }}
          className={cn(
            "z-50",
            "data-[state=closed]:animate-hide",
            "data-[side=top]:animate-slideUpAndFade",
          )}>
          {children}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  )
}

function CommandBarValue({ className, ref, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      ref={ref}
      className={cn("px-3 py-2.5 text-xs text-on-dark tabular-nums", className)}
      {...props}
    />
  )
}
CommandBarValue.displayName = "CommandBar.Value"

function CommandBarBar({ className, ref, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      ref={ref}
      className={cn(
        "relative flex items-center rounded-lg px-1",
        "bg-ink text-canvas dark:bg-surface-muted dark:text-ink",
        className,
      )}
      {...props}
    />
  )
}

function CommandBarSeperator({
  className,
  ref,
  ...props
}: Omit<React.ComponentProps<"div">, "children">) {
  return <div ref={ref} className={cn("h-4 w-px bg-on-dark-soft", className)} {...props} />
}
CommandBarSeperator.displayName = "CommandBar.Seperator"

interface CommandProps extends Omit<React.ComponentProps<"button">, "children" | "onClick"> {
  action: () => void | Promise<void>
  label: string
  shortcut: { shortcut: string; label?: string }
}

function CommandBarCommand({
  className,
  type = "button",
  label,
  action,
  shortcut,
  disabled,
  ref,
  ...props
}: CommandProps) {
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (
        target?.isContentEditable ||
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT"
      ) {
        return
      }
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const pressedKey = event.key.toLowerCase()
      const shortcutKey = shortcut.shortcut.toLowerCase()
      if (pressedKey === shortcutKey) {
        event.preventDefault()
        event.stopPropagation()
        action()
      }
    }

    if (!disabled) document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [action, shortcut, disabled])

  return (
    <span
      className={cn(
        "flex items-center gap-x-2 rounded-lg p-1 text-xs font-medium",
        "bg-ink text-canvas transition outline-none focus:z-10 dark:bg-surface-muted dark:text-ink",
        "sm:last-of-type:-mr-1",
        className,
      )}>
      <button
        ref={ref}
        type={type}
        onClick={action}
        disabled={disabled}
        className={cn(
          "flex items-center gap-x-2 rounded-md px-1 py-1 hover:bg-on-dark-soft",
          "focus-visible:bg-on-dark-soft focus-visible:hover:bg-on-dark-soft",
          "disabled:text-on-dark",
        )}
        {...props}>
        <span>{label}</span>
        <span className={shortcutStyles}>
          {shortcut.label ? shortcut.label.toUpperCase() : shortcut.shortcut.toUpperCase()}
        </span>
      </button>
    </span>
  )
}
CommandBarCommand.displayName = "CommandBar.Command"

export { CommandBar, CommandBarBar, CommandBarCommand, CommandBarSeperator, CommandBarValue }
