// @ts-nocheck
"use client"

import * as DropdownMenuPrimitives from "@radix-ui/react-dropdown-menu"
import { Check, ChevronRight, CircleDot } from "lucide-react"
import * as React from "react"
import { tv } from "tailwind-variants"

import { cn } from "@/lib/format"

const DropdownMenu = DropdownMenuPrimitives.Root

const DropdownMenuTrigger = DropdownMenuPrimitives.Trigger

const DropdownMenuGroup = DropdownMenuPrimitives.Group

const DropdownMenuSubMenu = DropdownMenuPrimitives.Sub

const DropdownMenuRadioGroup = DropdownMenuPrimitives.RadioGroup

function DropdownMenuSubMenuTrigger({
  className,
  children,
  ref: forwardedRef,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitives.SubTrigger>) {
  return (
    <DropdownMenuPrimitives.SubTrigger
      ref={forwardedRef}
      className={cn(
        "shiori-menu-item",
        "cursor-pointer gap-2",
        "data-[state=open]:bg-surface-muted",
        className,
      )}
      {...props}>
      {children}
      <ChevronRight className="ml-auto shrink-0 text-ink-muted" aria-hidden="true" />
    </DropdownMenuPrimitives.SubTrigger>
  )
}

function DropdownMenuSubMenuContent({
  className,
  footer,
  sideOffset = 15,
  collisionPadding = 8,
  ref: forwardedRef,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitives.SubContent> & {
  footer?: React.ReactNode
}) {
  return (
    <DropdownMenuPrimitives.Portal>
      <DropdownMenuPrimitives.SubContent
        ref={forwardedRef}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        className={cn(
          "shiori-panel",
          "relative z-50 flex max-h-60 flex-col overflow-hidden p-1.5",
          "min-w-40",
          "text-ink dark:text-ink",
          "shiori-dropdown",
          className,
        )}
        {...props}>
        <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto">{children}</div>
        {footer}
      </DropdownMenuPrimitives.SubContent>
    </DropdownMenuPrimitives.Portal>
  )
}

function DropdownMenuContent({
  className,
  footer,
  children,
  sideOffset = 8,
  collisionPadding = 8,
  align = "center",
  loop = true,
  ref: forwardedRef,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitives.Content> & { footer?: React.ReactNode }) {
  return (
    <DropdownMenuPrimitives.Portal>
      <DropdownMenuPrimitives.Content
        ref={forwardedRef}
        className={cn(
          "shiori-panel",
          "relative z-50 flex max-h-60 flex-col overflow-hidden p-1.5",
          "min-w-56",
          "text-ink dark:text-ink",
          "shiori-dropdown",
          className,
        )}
        sideOffset={sideOffset}
        align={align}
        collisionPadding={collisionPadding}
        loop={loop}
        {...props}>
        <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto">{children}</div>
        {footer}
      </DropdownMenuPrimitives.Content>
    </DropdownMenuPrimitives.Portal>
  )
}

const trailingIcon = tv({
  base: "flex items-center",
  variants: {
    danger: {
      true: "text-rose-600",
    },
  },
  defaultVariants: {
    danger: false,
  },
})

function DropdownMenuTrailing({
  hint,
  shortcut,
  icon,
  tone = "default",
}: {
  hint?: string
  shortcut?: string
  icon?: React.ReactNode
  tone?: "default" | "danger"
}) {
  if (!hint && !shortcut && !icon) return null
  return (
    <span className="ml-auto flex shrink-0 items-center gap-2 pl-2 text-xs font-normal text-ink-muted">
      {hint && <span>{hint}</span>}
      {shortcut && <span className="tracking-widest">{shortcut}</span>}
      {icon && <span className={trailingIcon({ danger: tone === "danger" })}>{icon}</span>}
    </span>
  )
}

function DropdownMenuItem({
  className,
  shortcut,
  hint,
  icon,
  tone = "default",
  children,
  ref: forwardedRef,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitives.Item> & {
  shortcut?: string
  hint?: string
  icon?: React.ReactNode
  tone?: "default" | "danger"
}) {
  return (
    <DropdownMenuPrimitives.Item
      ref={forwardedRef}
      className={cn("shiori-menu-item", "group/DropdownMenuItem cursor-pointer gap-2", className)}
      {...props}>
      {children}
      <DropdownMenuTrailing hint={hint} shortcut={shortcut} icon={icon} tone={tone} />
    </DropdownMenuPrimitives.Item>
  )
}

function DropdownMenuCheckboxItem({
  className,
  hint,
  shortcut,
  icon,
  children,
  checked,
  ref: forwardedRef,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitives.CheckboxItem> & {
  shortcut?: string
  hint?: string
  icon?: React.ReactNode
}) {
  return (
    <DropdownMenuPrimitives.CheckboxItem
      ref={forwardedRef}
      className={cn(
        "shiori-menu-item",
        "group/DropdownMenuCheckboxItem cursor-pointer gap-2",
        className,
      )}
      checked={checked}
      {...props}>
      {children}
      <DropdownMenuTrailing
        hint={hint}
        shortcut={shortcut}
        icon={
          <React.Fragment>
            {icon && (
              <span className="flex items-center group-data-[state=checked]/DropdownMenuCheckboxItem:hidden">
                {icon}
              </span>
            )}
            <Check
              aria-hidden="true"
              className="hidden shrink-0 text-accent-surface group-data-[state=checked]/DropdownMenuCheckboxItem:block"
            />
          </React.Fragment>
        }
      />
    </DropdownMenuPrimitives.CheckboxItem>
  )
}

function DropdownMenuRadioItem({
  className,
  hint,
  shortcut,
  icon,
  children,
  iconType = "radio",
  ref: forwardedRef,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitives.RadioItem> & {
  shortcut?: string
  hint?: string
  icon?: React.ReactNode
  iconType?: "check" | "radio" | "none"
}) {
  return (
    <DropdownMenuPrimitives.RadioItem
      ref={forwardedRef}
      className={cn(
        "shiori-menu-item",
        "group/DropdownMenuRadioItem cursor-pointer gap-2",
        className,
      )}
      {...props}>
      {children}
      <DropdownMenuTrailing
        hint={hint}
        shortcut={shortcut}
        icon={
          <React.Fragment>
            {icon && (
              <span
                className={cn(
                  "flex items-center",
                  iconType !== "none" && "group-data-[state=checked]/DropdownMenuRadioItem:hidden",
                )}>
                {icon}
              </span>
            )}
            {iconType === "radio" && (
              <CircleDot
                aria-hidden="true"
                className="hidden shrink-0 text-accent-surface group-data-[state=checked]/DropdownMenuRadioItem:block"
              />
            )}
            {iconType === "check" && (
              <Check
                aria-hidden="true"
                className="hidden shrink-0 text-accent-surface group-data-[state=checked]/DropdownMenuRadioItem:block"
              />
            )}
          </React.Fragment>
        }
      />
    </DropdownMenuPrimitives.RadioItem>
  )
}

function DropdownMenuLabel({
  className,
  ref: forwardedRef,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitives.Label>) {
  return (
    <DropdownMenuPrimitives.Label
      ref={forwardedRef}
      className={cn("shiori-menu-label", className)}
      {...props}
    />
  )
}

function DropdownMenuSeparator({
  className,
  ref: forwardedRef,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitives.Separator>) {
  return (
    <DropdownMenuPrimitives.Separator
      ref={forwardedRef}
      className={cn("-mx-1.5 my-1.5 h-px border-t border-line", className)}
      {...props}
    />
  )
}

function DropdownMenuFooter({
  className,
  ref: forwardedRef,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      ref={forwardedRef}
      className={cn(
        "shiori-overlay-footer",
        "-mx-1.5 mt-1.5 -mb-1.5 flex items-center text-xs font-normal text-ink-muted",
        className,
      )}
      {...props}
    />
  )
}

const DropdownMenuIconWrapper = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) => {
  return (
    <div
      className={cn(
        "text-ink-muted dark:text-ink-muted",
        "group-data-disabled/DropdownMenuItem:text-ink-muted",
        "group-data-disabled/DropdownMenuItem:dark:text-ink",
        className,
      )}
      {...props}
    />
  )
}

export {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuFooter,
  DropdownMenuGroup,
  DropdownMenuIconWrapper,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSubMenu,
  DropdownMenuSubMenuContent,
  DropdownMenuSubMenuTrigger,
  DropdownMenuTrigger,
}
