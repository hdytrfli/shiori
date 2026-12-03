import { Check, Copy } from "lucide-react"
import * as React from "react"
import ReactMarkdown, { type Components, type ExtraProps } from "react-markdown"
import remarkGfm from "remark-gfm"

import { Button } from "@/components/controls/button"
import { TextLink } from "@/components/foundations/text-link"
import { Card, CardBody, CardFooter } from "@/components/surfaces/card"
import { cn } from "@/lib/format"

type PreProps = React.ComponentProps<"pre"> & ExtraProps

function readLanguage(node: PreProps["node"]): string {
  const children = node?.children ?? []
  for (const child of children) {
    if (child.type !== "element") continue
    const classNames = child.properties?.className
    const values = Array.isArray(classNames) ? classNames : [classNames]
    for (const value of values) {
      if (typeof value !== "string") continue
      if (value.startsWith("language-")) return value.slice(9)
    }
  }
  return "code"
}

function CodeBlock({ node, children }: PreProps) {
  const preRef = React.useRef<HTMLPreElement>(null)
  const [copied, setCopied] = React.useState(false)
  const language = readLanguage(node)

  React.useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => {
      setCopied(false)
    }, 2000)
    return () => {
      window.clearTimeout(timer)
    }
  }, [copied])

  const onCopy = async () => {
    const text = preRef.current?.innerText ?? ""
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <Card className="mt-4 first:mt-0">
      <CardBody className="p-0">
        <pre
          ref={preRef}
          className="overflow-x-auto p-4 font-mono text-xs leading-5 break-words whitespace-pre-wrap text-ink">
          {children}
        </pre>
      </CardBody>
      <CardFooter className="flex items-center justify-between">
        <span className="font-mono text-xs text-ink-muted">{language}</span>
        <Button variant="ghost" size="xs" onClick={onCopy}>
          {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
          {copied ? "Copied" : "Copy"}
        </Button>
      </CardFooter>
    </Card>
  )
}

const markdownComponents: Components = {
  h1: ({ children }) => {
    return <h1 className="text-2xl font-semibold text-ink">{children}</h1>
  },
  h2: ({ children }) => {
    return <h2 className="mt-10 text-lg font-semibold text-ink first:mt-0">{children}</h2>
  },
  h3: ({ children }) => {
    return <h3 className="mt-6 text-sm font-semibold text-ink">{children}</h3>
  },
  h4: ({ children }) => {
    return <h4 className="mt-5 text-sm font-medium text-ink">{children}</h4>
  },
  p: ({ children }) => {
    return (
      <p className="wrap-break-words mt-3 text-sm leading-6 text-ink-muted first:mt-0">
        {children}
      </p>
    )
  },
  ul: ({ children }) => {
    return (
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-ink-muted first:mt-0">
        {children}
      </ul>
    )
  },
  ol: ({ children }) => {
    return (
      <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm leading-6 text-ink-muted first:mt-0">
        {children}
      </ol>
    )
  },
  li: ({ children }) => {
    return <li className="pl-0.5 marker:text-subtle">{children}</li>
  },
  strong: ({ children }) => {
    return <strong className="font-medium text-ink">{children}</strong>
  },
  a: ({ href, children }) => {
    return <TextLink href={href}>{children}</TextLink>
  },
  code: ({ className, children }) => {
    const isBlock = className !== undefined
    const styles = cn({
      "rounded-md bg-surface-muted px-1 py-0.5 font-mono text-xs break-words text-ink": !isBlock,
    })
    return <code className={styles}>{children}</code>
  },
  pre: CodeBlock,
  blockquote: ({ children }) => {
    return (
      <blockquote className="mt-4 border-l-2 border-line pl-4 text-sm leading-6 text-ink-muted">
        {children}
      </blockquote>
    )
  },
  hr: () => {
    return <hr className="my-8 border-line" />
  },
  table: ({ children }) => {
    return (
      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">{children}</table>
      </div>
    )
  },
  th: ({ children }) => {
    return (
      <th className="border-b border-line px-3 py-2 text-xs font-medium text-ink">{children}</th>
    )
  },
  td: ({ children }) => {
    return (
      <td className="border-b border-line px-3 py-2 align-top text-xs leading-5 text-ink-muted">
        {children}
      </td>
    )
  },
}

export function Markdown({ children }: { children: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
      {children}
    </ReactMarkdown>
  )
}
