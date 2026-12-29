"use client"

import dynamic from "next/dynamic"
import { useEffect, useRef, useState } from "react"

const WatershedMap = dynamic(() => import("./watershed-map"), { ssr: false })

/** Holds the map's space and only downloads it once the reader scrolls near. */
export function WatershedMapLoader() {
  const box = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    if (!box.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setNear(true)
        observer.disconnect()
      },
      { rootMargin: "600px 0px" },
    )
    observer.observe(box.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={box}
      className="min-h-[720px] md:min-h-0 md:h-[540px] rounded-2xl overflow-hidden border border-[var(--border-color)] bg-white"
    >
      {near && <WatershedMap />}
    </div>
  )
}
