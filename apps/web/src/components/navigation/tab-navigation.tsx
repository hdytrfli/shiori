import * as NavigationMenuPrimitives from "@radix-ui/react-navigation-menu"
import * as React from "react"
import { tv } from "tailwind-variants"

import { useIndicatorTransition } from "@/hooks/use-indicator-transition"
import { cn } from "@/lib/format"

interface SubtreeOptions {
  asChild?: boolean
  children: React.ReactNode
}

type ContentRenderer = (children: React.ReactNode) => React.ReactNode

export function getSubtree(
  options: SubtreeOptions,
  content: React.ReactNode | ContentRenderer,
): React.ReactNode {
  const { asChild, children } = options

  if (!asChild) return typeof content === "function" ? content(children) : content

  const firstChild = React.Children.only(children) as React.ReactElement<{
    children?: React.ReactNode
  }>
  const contentValue = typeof content === "function" ? content(firstChild.props.children) : content

  return React.cloneElement(firstChild, { children: contentValue })
}

const tabLink = tv({
  base: "group relative flex shrink-0 items-center justify-center select-none",
  variants: {
    disabled: {
      true: "pointer-events-none",
    },
  },
  defaultVariants: {
    disabled: false,
  },
})

const tabLabel = tv({
  base: cn(
    "flex items-center justify-center p-3",
    "text-sm font-medium whitespace-nowrap transition-colors",
    "text-ink-muted dark:text-ink-muted",
    "group-hover:text-ink group-hover:dark:text-ink-muted",
    "group-data-[active]:text-ink",
  ),
  variants: {
    disabled: {
      true: "pointer-events-none text-subtle dark:text-ink",
    },
  },
  defaultVariants: {
    disabled: false,
  },
})

function TabNavigation({
  className,
  children,
  ref: forwardedRef,
  ...props
}: Omit<
  React.ComponentProps<typeof NavigationMenuPrimitives.Root>,
  "orientation" | "defaultValue" | "dir"
>) {
  const listRef = React.useRef<React.ElementRef<typeof NavigationMenuPrimitives.List>>(null)
  const { animate, pause } = useIndicatorTransition()
  const [indicator, setIndicator] = React.useState({
    left: 0,
    width: 0,
    visible: false,
  })

  React.useLayoutEffect(() => {
    const list = listRef.current
    if (!list) return

    const update = () => {
      const active = list.querySelector<HTMLElement>("[data-active]")
      if (!active) {
        setIndicator((current) => {
          return current.visible ? { ...current, visible: false } : current
        })
        return
      }
      const listRect = list.getBoundingClientRect()
      const activeRect = active.getBoundingClientRect()
      const next = {
        left: activeRect.left - listRect.left + list.scrollLeft,
        width: activeRect.width,
        visible: true,
      }
      setIndicator((current) => {
        if (
          current.left === next.left &&
          current.width === next.width &&
          current.visible === next.visible
        ) {
          return current
        }
        return next
      })
    }

    update()
    const handleResize = () => {
      pause()
      update()
    }
    const observer = new ResizeObserver(handleResize)
    observer.observe(list)
    window.addEventListener("resize", handleResize)
    return () => {
      observer.disconnect()
      window.removeEventListener("resize", handleResize)
    }
  }, [children, pause])

  return (
    <NavigationMenuPrimitives.Root
      ref={forwardedRef}
      {...props}
      tremor-id="tremor-raw"
      asChild={false}>
      <NavigationMenuPrimitives.List
        ref={listRef}
        className={cn(
          "relative flex items-center justify-start border-b whitespace-nowrap",
          "border-line",
          className,
        )}>
        {children}
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute -bottom-px left-0 h-0.5 rounded-full",
            "bg-accent-surface",
            {
              "transition-all duration-200 ease-out": animate,
              "opacity-100": indicator.visible,
              "opacity-0": !indicator.visible,
            },
          )}
          style={{
            transform: "translateX(" + indicator.left + "px)",
            width: indicator.width,
          }}
        />
      </NavigationMenuPrimitives.List>
    </NavigationMenuPrimitives.Root>
  )
}

function TabNavigationLink({
  asChild,
  disabled,
  active = false,
  className,
  children,
  ref: forwardedRef,
  ...props
}: Omit<React.ComponentProps<typeof NavigationMenuPrimitives.Link>, "onSelect"> & {
  disabled?: boolean
  active?: boolean
}) {
  return (
    <NavigationMenuPrimitives.Item className="flex" aria-disabled={disabled}>
      <NavigationMenuPrimitives.Link
        aria-disabled={disabled}
        data-active={active ? "" : undefined}
        className={tabLink({ disabled })}
        ref={forwardedRef}
        onSelect={() => {}}
        asChild={asChild}
        {...props}>
        {getSubtree({ asChild, children }, (content) => (
          <span className={tabLabel({ disabled, class: className })}>{content}</span>
        ))}
      </NavigationMenuPrimitives.Link>
    </NavigationMenuPrimitives.Item>
  )
}

export { TabNavigation, TabNavigationLink }
