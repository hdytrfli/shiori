import * as React from "react"
import { tv } from "tailwind-variants"

const textLink = tv({
  base: "font-medium text-ink underline decoration-dotted decoration-2 underline-offset-4",
})

export function TextLink({ className, ...props }: React.ComponentProps<"a">) {
  const styles = textLink({ class: className })
  return <a className={styles} {...props} />
}
