import type { ReactNode } from "react"
import styles from "./floral-frame.module.css"

interface FloralFrameProps {
  children: ReactNode
  className?: string
}

/** 给封面图套上白色花纹边框（保持内容原有的圆角/溢出设置） */
export function FloralFrame({ children, className = "" }: FloralFrameProps) {
  return (
    <div className={`${styles.frame} ${className}`}>
      {children}
      <span className={`${styles.cornerTR}`} aria-hidden />
      <span className={`${styles.cornerBL}`} aria-hidden />
      <span className={`${styles.ornament} ${styles.ornamentTop}`} aria-hidden>
        ❦
      </span>
      <span className={`${styles.ornament} ${styles.ornamentBottom}`} aria-hidden>
        ❦
      </span>
    </div>
  )
}
