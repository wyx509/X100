"use client"

import { useCallback, useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { useRouter } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
import { ChinaFlagSplash } from "@/components/china-flag-splash"

interface GetStartedButtonProps {
  href?: string
  className?: string
}

export function GetStartedButton({ href = "/showcase", className = "" }: GetStartedButtonProps) {
  const [showEgg, setShowEgg] = useState(false)
  const [mounted, setMounted] = useState(false)
  const router = useRouter()

  useEffect(() => setMounted(true), [])

  // 用普通 button 而不是 Link，避免 Next 自动导航抢先跳走导致看不到动画
  const handleClick = () => {
    if (showEgg) return
    setShowEgg(true)
  }

  // 动画播完后淡出并跳转
  const handleEggComplete = useCallback(() => {
    setShowEgg(false)
    window.setTimeout(() => router.push(href), 300)
  }, [router, href])

  return (
    <>
      <div className={`flex justify-center items-center ${className}`}>
        {/* 入场动画 */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* 持续浮动，让按钮“动”起来 */}
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <button
              type="button"
              onClick={handleClick}
              className="group relative block cursor-pointer overflow-hidden rounded-[16px] bg-gradient-to-b from-stone-300/40 to-transparent p-[4px]"
            >
              {/* 光泽扫过 */}
              <motion.span
                className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/80 to-transparent"
                animate={{ x: ["-120%", "320%"] }}
                transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 1.8, ease: "easeInOut" }}
              />
              <div className="rounded-[12px] bg-gradient-to-b from-white to-stone-200/40 p-[4px] shadow-[0_1px_3px_rgba(0,0,0,0.5)] transition-all duration-150 active:scale-[0.995] active:shadow-[0_0px_1px_rgba(0,0,0,0.5)]">
                <div className="rounded-[8px] bg-gradient-to-b from-stone-200/40 to-white/80 px-4 py-2.5">
                  <div className="flex items-center justify-center gap-2">
                    <span className="font-semibold text-stone-900">Get Started</span>
                    <motion.span
                      className="text-stone-700"
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                    >
                      →
                    </motion.span>
                  </div>
                </div>
              </div>
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* 彩蛋：用 Portal 挂到 body，避免被父级缩放容器裁剪/透明化 */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {showEgg && <ChinaFlagSplash onComplete={handleEggComplete} />}
          </AnimatePresence>,
          document.body
        )}
    </>
  )
}
