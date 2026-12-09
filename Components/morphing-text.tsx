"use client"

import { useCallback, useEffect, useRef } from "react"

import { cn } from "@/lib/utils"

const morphTime = 1100

const useMorphingText = (texts: string[], active: boolean) => {
  const text1Ref = useRef<HTMLSpanElement>(null)
  const text2Ref = useRef<HTMLSpanElement>(null)

  const setStyles = useCallback((fraction: number) => {
    const [current1, current2] = [text1Ref.current, text2Ref.current]
    if (!current1 || !current2) return

    const safeFraction = Math.min(1, Math.max(0, fraction))
    current1.textContent = texts[0] ?? ""
    current2.textContent = texts[1] ?? ""
    current2.style.filter = `blur(${Math.min(8 / Math.max(safeFraction, 0.001) - 8, 100)}px)`
    current2.style.opacity = `${Math.pow(safeFraction, 0.4) * 100}%`
    current1.style.filter = `blur(${Math.min(8 / Math.max(1 - safeFraction, 0.001) - 8, 100)}px)`
    current1.style.opacity = `${Math.pow(1 - safeFraction, 0.4) * 100}%`
  }, [texts])

  useEffect(() => {
    setStyles(0)
  }, [setStyles])

  useEffect(() => {
    if (!active) {
      setStyles(0)
      return
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStyles(1)
      return
    }

    let animationFrameId = 0
    const start = performance.now()

    const animate = (now: number) => {
      const fraction = Math.min((now - start) / morphTime, 1)
      setStyles(fraction)
      if (fraction < 1) animationFrameId = requestAnimationFrame(animate)
    }

    animationFrameId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrameId)
  }, [active, setStyles])

  return { text1Ref, text2Ref }
}

interface MorphingTextProps {
  className?: string
  texts: string[]
  active?: boolean
}

const Texts: React.FC<Pick<MorphingTextProps, "texts" | "active">> = ({ texts, active = false }) => {
  const { text1Ref, text2Ref } = useMorphingText(texts, active)
  return (
    <>
      <span
        className="absolute inset-x-0 top-1/2 m-auto inline-block w-full -translate-y-1/2 text-center"
        ref={text1Ref}
      />
      <span
        className="absolute inset-x-0 top-1/2 m-auto inline-block w-full -translate-y-1/2 text-center"
        ref={text2Ref}
      />
    </>
  )
}

const SvgFilters: React.FC = () => (
  <svg
    id="filters"
    className="fixed h-0 w-0"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>
      <filter id="threshold">
        <feColorMatrix
          in="SourceGraphic"
          type="matrix"
          values="1 0 0 0 0
                  0 1 0 0 0
                  0 0 1 0 0
                  0 0 0 255 -140"
        />
      </filter>
    </defs>
  </svg>
)

export const MorphingText: React.FC<MorphingTextProps> = ({
  texts,
  className,
  active = false,
}) => (
  <div
    className={cn(
      "relative flex h-10 w-full items-center justify-center overflow-hidden text-center font-display text-[1.05rem] leading-tight font-bold filter-[url(#threshold)_blur(0.6px)]",
      className
    )}
  >
    <Texts texts={texts} active={active} />
    <SvgFilters />
  </div>
)
