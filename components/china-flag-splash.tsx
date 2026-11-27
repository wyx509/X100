"use client"

import { useEffect } from "react"
import { motion } from "framer-motion"

/** 生成五角星的 polygon 点，rotation 让尖角指向指定方向 */
function starPoints(cx: number, cy: number, r: number, rotation = 0) {
  const pts: string[] = []
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.382
    const angle = ((-90 + i * 36 + rotation) * Math.PI) / 180
    pts.push(`${(cx + rad * Math.cos(angle)).toFixed(2)},${(cy + rad * Math.sin(angle)).toFixed(2)}`)
  }
  return pts.join(" ")
}

const BIG_STAR = starPoints(50, 50, 30)

// 四颗小星：尖角朝向大星中心 (50,50)
const SMALL_STARS = [
  { x: 100, y: 20 },
  { x: 120, y: 40 },
  { x: 120, y: 65 },
  { x: 100, y: 85 },
].map(({ x, y }) => ({
  points: starPoints(x, y, 10, (Math.atan2(y - 50, x - 50) * 180) / Math.PI + 90),
}))

/** 闪烁的金色粒子 */
const SPARKS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: 5 + ((i * 29) % 90),
  top: 8 + ((i * 47) % 80),
  size: 8 + (i % 4) * 6,
  delay: 2.2 + i * 0.07,
}))

function Flag() {
  return (
    <div className="relative flex items-start">
      {/* 旗杆 */}
      <div className="relative z-10 mr-0 h-[260px] w-[7px] rounded-full bg-gradient-to-b from-amber-200 via-yellow-500 to-amber-700 shadow-[0_0_10px_rgba(255,215,0,0.6)] md:h-[330px]">
        <div className="absolute -left-[7px] -top-[13px] h-[22px] w-[22px] rounded-full bg-gradient-to-br from-yellow-200 to-amber-600 shadow-[0_0_16px_rgba(255,215,0,0.8)]" />
      </div>

      {/* 飘扬的旗面 */}
      <motion.div
        className="origin-left"
        style={{ transformOrigin: "left center", perspective: 900 }}
        initial={{ opacity: 0, x: -20, scale: 0.85 }}
        animate={{
          opacity: 1,
          x: 0,
          scale: [0.85, 1.02, 1],
          rotateY: [0, -14, 10, -16, 8, -12, 4, 0],
          skewY: [0, 1.5, -1.5, 2, -2, 1.5, -1, 0],
        }}
        transition={{
          opacity: { duration: 0.5, delay: 0.2 },
          x: { duration: 0.5, delay: 0.2 },
          scale: { duration: 0.5, delay: 0.2 },
          rotateY: {
            duration: 2.2,
            delay: 0.7,
            times: [0, 0.14, 0.28, 0.42, 0.57, 0.71, 0.86, 1],
            ease: "easeInOut",
          },
          skewY: {
            duration: 2.2,
            delay: 0.7,
            times: [0, 0.14, 0.28, 0.42, 0.57, 0.71, 0.86, 1],
            ease: "easeInOut",
          },
        }}
      >
        <svg
          viewBox="0 0 300 200"
          className="h-[174px] w-[260px] drop-shadow-[0_10px_22px_rgba(0,0,0,0.45)] md:h-[220px] md:w-[330px]"
        >
          <rect width="300" height="200" fill="#DE2910" />
          <polygon points={BIG_STAR} fill="#FFDE00" />
          {SMALL_STARS.map((s, i) => (
            <polygon key={i} points={s.points} fill="#FFDE00" />
          ))}
        </svg>
      </motion.div>
    </div>
  )
}

export function ChinaFlagSplash({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(onComplete, 4000)
    return () => window.clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        background:
          "radial-gradient(circle at 50% 40%, #7a0f12 0%, #4a0810 45%, #1a0308 100%)",
      }}
    >
      {/* 背景放射光晕 */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] rounded-full"
        style={{
          x: "-50%",
          y: "-50%",
          background:
            "radial-gradient(circle, rgba(255,215,90,0.28) 0%, rgba(255,120,60,0.12) 45%, transparent 70%)",
        }}
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: [0.6, 1.15, 1], opacity: [0, 1, 0.85] }}
        transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
      />

      {/* 飘扬的五星红旗 */}
      <motion.div
        className="relative z-20 -mt-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        <Flag />
      </motion.div>

      {/* 金色粒子 */}
      {SPARKS.map((s) => (
        <motion.span
          key={`spark-${s.id}`}
          className="pointer-events-none absolute z-10 select-none text-yellow-300"
          style={{ left: `${s.left}%`, top: `${s.top}%`, fontSize: s.size }}
          initial={{ opacity: 0, scale: 0, y: 0 }}
          animate={{
            opacity: [0, 1, 0.4, 0],
            scale: [0, 1.2, 0.9, 0.6],
            y: [0, -18, -34, -48],
          }}
          transition={{ delay: s.delay, duration: 1.6, ease: "easeOut" }}
        >
          ✦
        </motion.span>
      ))}

      {/* 花样字体 */}
      <motion.div
        className="relative z-30 mt-8 flex flex-col items-center px-4 text-center"
        initial={{ opacity: 0, scale: 0.3, y: 60, rotateX: -35 }}
        animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
        transition={{ delay: 2.3, type: "spring", stiffness: 170, damping: 12 }}
      >
        <motion.h2
          className="whitespace-nowrap text-4xl font-black tracking-tight sm:text-5xl md:text-7xl"
          style={{
            backgroundImage:
              "linear-gradient(180deg,#fff8d6 0%,#ffd76a 35%,#ff9e2c 70%,#ffe58a 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            WebkitTextStroke: "1px rgba(120,20,10,0.85)",
            filter:
              "drop-shadow(0 6px 0 rgba(120,20,10,0.55)) drop-shadow(0 10px 24px rgba(255,180,60,0.6))",
          }}
        >
          中国人都想去的地方来咯
        </motion.h2>

        <motion.div
          className="mt-4 h-[2px] w-0 rounded-full bg-gradient-to-r from-transparent via-yellow-300 to-transparent"
          animate={{ width: ["0%", "90%"] }}
          transition={{ delay: 2.8, duration: 0.8, ease: "easeOut" }}
        />

        <motion.p
          className="mt-4 text-sm font-medium tracking-[0.35em] text-amber-100/90 md:text-lg"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.0, duration: 0.5 }}
        >
          此生无悔入华夏 · 欢迎来到 X100
        </motion.p>
      </motion.div>
    </motion.div>
  )
}
