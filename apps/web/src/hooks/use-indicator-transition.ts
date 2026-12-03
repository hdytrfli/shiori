import * as React from "react"

/**
 * Enables CSS transitions only after the indicator has been positioned once.
 * `pause` temporarily disables transitions for layout changes such as resizes.
 */
export function useIndicatorTransition() {
  const [animate, setAnimate] = React.useState(false)
  const frame = React.useRef<number | null>(null)

  const enable = React.useCallback(() => {
    if (frame.current !== null) cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      frame.current = requestAnimationFrame(() => {
        frame.current = null
        setAnimate(true)
      })
    })
  }, [])

  const pause = React.useCallback(() => {
    setAnimate(false)
    enable()
  }, [enable])

  React.useEffect(() => {
    enable()
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current)
    }
  }, [enable])

  return { animate, pause }
}
