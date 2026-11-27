"use client"

import { useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { getAllTags } from "@/lib/collections"
import { motion } from "framer-motion"

/** 五声音阶（C 大调），每个标签对应一个音高，越靠后越高，与彩虹色呼应 */
const SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51]

let audioCtx: AudioContext | null = null

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null
  try {
    if (!audioCtx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!AC) return null
      audioCtx = new AC()
    }
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {})
    return audioCtx
  } catch {
    return null
  }
}

/** 播放一个轻柔的「叮」声 */
function playHoverTone(frequency: number) {
  const ctx = getAudioContext()
  if (!ctx) return
  try {
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = "sine"
    osc.frequency.setValueAtTime(frequency, now)
    gain.gain.setValueAtTime(0, now)
    gain.gain.linearRampToValueAtTime(0.12, now + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.3)
  } catch {
    // 音效失败不影响功能
  }
}

/** 按序号生成彩虹渐变底色 */
function rainbowStyle(index: number, total: number, active: boolean) {
  const hue = Math.round((index * 360) / Math.max(total, 1))
  return {
    background: `linear-gradient(135deg, hsl(${hue} 85% 62%), hsl(${(hue + 30) % 360} 85% 52%))`,
    boxShadow: active
      ? `0 0 0 2px rgba(255,255,255,0.9), 0 4px 14px hsl(${hue} 85% 50% / 0.5)`
      : `0 2px 8px hsl(${hue} 80% 50% / 0.35)`,
  }
}

export default function TagFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const currentTag = searchParams.get("tag") || ""
  const tags = getAllTags()

  // 首次任意点击解锁浏览器音频（自动播放策略），之后悬停即可发声
  useEffect(() => {
    const unlock = () => {
      const ctx = getAudioContext()
      if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {})
    }
    document.addEventListener("pointerdown", unlock)
    return () => document.removeEventListener("pointerdown", unlock)
  }, [])

  const handleTagClick = (tag: string) => {
    const params = new URLSearchParams(searchParams.toString())

    if (currentTag === tag) {
      params.delete("tag")
    } else {
      params.set("tag", tag)
    }

    router.push(`/showcase?${params.toString()}`)
  }

  return (
    <motion.div
      className="flex flex-nowrap gap-1.5 justify-center"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {tags.map((tag, index) => {
        const active = currentTag === tag
        return (
          <motion.button
            key={tag}
            onClick={() => handleTagClick(tag)}
            onMouseEnter={() => playHoverTone(SCALE[index % SCALE.length])}
            style={rainbowStyle(index, tags.length, active)}
            className={`whitespace-nowrap px-3.5 py-2.5 rounded-full transition-all text-lg font-medium text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.4)] hover:brightness-110 ${
              active ? "font-bold" : ""
            }`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
          >
            {tag}
          </motion.button>
        )
      })}
    </motion.div>
  )
}
