"use client"

import { useEffect } from "react"
import { motion } from "framer-motion"

const RIBBON_COLORS = [
  "#ff5e7e", "#ffb648", "#ffe066", "#4ad991",
  "#4dc9ff", "#8a7bff", "#ff79e1", "#45e0d0",
]

/** 从蛋里喷射出的彩带：极坐标铺开一圈 */
const RIBBONS = Array.from({ length: 20 }, (_, i) => {
  const angle = (i / 20) * Math.PI * 2 + ((i % 3) - 1) * 0.1
  const distance = 230 + (i % 5) * 55
  return {
    id: i,
    color: RIBBON_COLORS[i % RIBBON_COLORS.length],
    tx: Math.cos(angle) * distance,
    ty: Math.sin(angle) * distance,
    rotateTo: ((angle * 180) / Math.PI + 360) * (i % 2 ? 1 : -1),
    delay: 0.6 + (i % 7) * 0.015,
    width: 7 + (i % 3) * 2,
    height: 64 + (i % 4) * 14,
    radius: 4 + (i % 3) * 3,
  }
})

/** 蛋壳碎片：不规则三角块 */
const SHARDS = Array.from({ length: 8 }, (_, i) => {
  const angle = (i / 8) * Math.PI * 2 + 0.35
  const distance = 150 + (i % 3) * 70
  return {
    id: i,
    tx: Math.cos(angle) * distance,
    ty: Math.sin(angle) * distance - 60,
    rotate: (i % 2 ? 1 : -1) * (150 + i * 28),
    size: 16 + (i % 3) * 9,
    clip: i % 2
      ? "polygon(50% 0%, 100% 75%, 0% 100%)"
      : "polygon(0% 0%, 100% 35%, 65% 100%)",
  }
})

/** 闪烁的小星星 */
const STARS = Array.from({ length: 11 }, (_, i) => ({
  id: i,
  left: 6 + ((i * 37) % 88),
  top: 10 + ((i * 53) % 72),
  size: 14 + (i % 3) * 10,
  delay: 1.35 + i * 0.08,
}))

export function EggSplash({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(onComplete, 2900)
    return () => window.clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
      style={{
        background: "radial-gradient(circle at 50% 42%, #3a2266 0%, #170d2e 55%, #07040f 100%)",
      }}
    >
      {/* 蛋壳裂开瞬间的爆闪光 */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 rounded-full"
        style={{
          x: "-50%",
          y: "-50%",
          background:
            "radial-gradient(circle, rgba(255,255,255,0.92) 0%, rgba(255,225,150,0.4) 38%, transparent 70%)",
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.3, 2.3], opacity: [0, 1, 0] }}
        transition={{ duration: 1.15, delay: 0.55, times: [0, 0.3, 1], ease: "easeOut" }}
      />

      {/* 蛋壳 —— 上半片，向上翻飞 */}
      <motion.div
        className="absolute left-1/2 top-1/2 z-30 h-[92px] w-[124px]"
        style={{
          borderRadius: "62px 62px 6px 6px",
          background: "linear-gradient(160deg, #fffdf7 0%, #f4e9d8 60%, #e6d3bb 100%)",
          boxShadow:
            "inset -8px -6px 16px rgba(180,150,110,0.35), inset 6px 6px 14px rgba(255,255,255,0.9)",
        }}
        initial={{ x: "-50%", y: "-100%", rotate: 0, scale: 0.6, opacity: 0 }}
        animate={{
          x: ["-50%", "-50%", "-52%", "-78%"],
          y: ["-100%", "-108%", "-110%", "-360%"],
          rotate: [0, 0, -12, -115],
          scale: [0.6, 1.08, 1, 1],
          opacity: [0, 1, 1, 0],
        }}
        transition={{ duration: 1.5, delay: 0.28, times: [0, 0.15, 0.3, 1], ease: "easeOut" }}
      >
        <span className="absolute left-6 top-5 h-2.5 w-2.5 rounded-full bg-amber-200/70" />
        <span className="absolute right-7 top-9 h-2 w-2 rounded-full bg-amber-200/60" />
      </motion.div>

      {/* 蛋壳 —— 下半片，向下坠落 */}
      <motion.div
        className="absolute left-1/2 top-1/2 z-30 h-[92px] w-[124px]"
        style={{
          borderRadius: "6px 6px 62px 62px",
          background: "linear-gradient(160deg, #fffdf7 0%, #f4e9d8 60%, #e6d3bb 100%)",
          boxShadow:
            "inset -8px 6px 16px rgba(180,150,110,0.35), inset 6px -6px 14px rgba(255,255,255,0.9)",
        }}
        initial={{ x: "-50%", y: 0, rotate: 0, scale: 0.6, opacity: 0 }}
        animate={{
          x: ["-50%", "-50%", "-49%", "-32%"],
          y: [0, "4%", "6%", "190%"],
          rotate: [0, 0, 8, 70],
          scale: [0.6, 1.08, 1, 1],
          opacity: [0, 1, 1, 0],
        }}
        transition={{ duration: 1.5, delay: 0.28, times: [0, 0.15, 0.3, 1], ease: "easeOut" }}
      >
        <span className="absolute bottom-6 left-8 h-2 w-2 rounded-full bg-amber-200/70" />
        <span className="absolute bottom-9 right-6 h-1.5 w-1.5 rounded-full bg-amber-200/60" />
      </motion.div>

      {/* 飞散的蛋壳碎片 */}
      {SHARDS.map((s) => (
        <motion.div
          key={`shard-${s.id}`}
          className="pointer-events-none absolute left-1/2 top-1/2 z-20"
          style={{
            width: s.size,
            height: s.size,
            clipPath: s.clip,
            background: "linear-gradient(160deg, #fffdf7, #e6d3bb)",
            boxShadow: "0 2px 6px rgba(0,0,0,0.25)",
          }}
          initial={{ x: 0, y: 0, rotate: 0, scale: 0.5, opacity: 0 }}
          animate={{
            x: [0, s.tx * 0.5, s.tx],
            y: [0, s.ty * 0.5 - 30, s.ty + 60],
            rotate: [0, s.rotate * 0.5, s.rotate],
            scale: [0.5, 1, 0.9],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 1.7,
            delay: 0.6 + (s.id % 3) * 0.02,
            times: [0, 0.4, 1],
            ease: "easeOut",
          }}
        />
      ))}

      {/* 从蛋里爆开的彩带 */}
      {RIBBONS.map((r) => (
        <motion.div
          key={`ribbon-${r.id}`}
          className="pointer-events-none absolute left-1/2 top-1/2 z-20"
          style={{
            width: r.width,
            height: r.height,
            borderRadius: r.radius,
            background: `linear-gradient(180deg, ${r.color}, rgba(255,255,255,0.25))`,
            boxShadow: `0 0 12px ${r.color}88`,
          }}
          initial={{ x: 0, y: 0, rotate: 0, scaleY: 0.2, opacity: 0 }}
          animate={{
            x: [0, r.tx * 0.5, r.tx * 0.95, r.tx],
            y: [0, r.ty * 0.5 - 20, r.ty - 10, r.ty + 130],
            rotate: [0, r.rotateTo * 0.4, r.rotateTo * 0.8, r.rotateTo],
            scaleY: [0.2, 1, 1, 0.85],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 2.1,
            delay: r.delay,
            times: [0, 0.25, 0.6, 1],
            ease: "easeOut",
          }}
        />
      ))}

      {/* 闪烁星光 */}
      {STARS.map((s) => (
        <motion.span
          key={`star-${s.id}`}
          className="pointer-events-none absolute z-10 select-none text-amber-200"
          style={{ left: `${s.left}%`, top: `${s.top}%`, fontSize: s.size }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 1, 0.5, 1],
            scale: [0, 1.2, 0.9, 1.1],
            rotate: [0, 30, -20, 0],
          }}
          transition={{
            delay: s.delay,
            duration: 1.6,
            repeat: Infinity,
            repeatDelay: 0.6,
          }}
        >
          ✦
        </motion.span>
      ))}

      {/* 花样欢迎字体 */}
      <motion.div
        className="relative z-40 flex flex-col items-center px-6 text-center"
        initial={{ opacity: 0, scale: 0.5, y: 40, filter: "blur(14px)" }}
        animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
        transition={{ delay: 1.4, type: "spring", stiffness: 160, damping: 14 }}
      >
        <motion.h2
          className="text-6xl font-black italic tracking-tight md:text-8xl"
          style={{
            backgroundImage:
              "linear-gradient(90deg,#ff5e7e,#ffb648,#ffe066,#4ad991,#4dc9ff,#8a7bff,#ff79e1,#ff5e7e)",
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            filter: "drop-shadow(0 4px 18px rgba(255,180,220,0.45))",
          }}
          animate={{ backgroundPosition: ["0% 50%", "200% 50%", "0% 50%"] }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        >
          Welcome
        </motion.h2>
        <motion.p
          className="mt-3 text-base font-medium tracking-[0.3em] text-white/85 md:text-2xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.6 }}
        >
          欢迎进入 X100
        </motion.p>
        <motion.div
          className="mt-5 h-1 w-40 rounded-full"
          style={{
            background:
              "linear-gradient(90deg,transparent,#ffd166,#ff5e7e,#4dc9ff,transparent)",
          }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.8, duration: 0.7, ease: "easeOut" }}
        />
      </motion.div>
    </motion.div>
  )
}
