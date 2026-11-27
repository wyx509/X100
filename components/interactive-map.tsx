import type { CSSProperties } from "react"
import { motion } from "framer-motion"
import styles from "./interactive-map.module.css"

// 城市点坐标（占地图宽高的百分比）对应项目的摄影系列
const CITIES = [
  { name: "Iceland", icon: "🏔️", x: 45, y: 13 },
  { name: "Morocco", icon: "🐪", x: 47, y: 38 },
  { name: "Tokyo", icon: "🏯", x: 88, y: 33 },
  { name: "Bali", icon: "🌴", x: 82, y: 62 },
  { name: "China", icon: "🇨🇳", x: 78, y: 36 },
]

export function InteractiveMap() {
  return (
    <motion.div
      className="flex justify-center"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.65 }}
    >
      <div className={styles["map-container"]}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/world-map.svg" alt="" className={styles["map-background"]} />
        <div className={styles["map-cities"]}>
          {CITIES.map((city) => (
            <div
              key={city.name}
              className={styles["map-city"]}
              style={{ "--x": city.x, "--y": city.y } as CSSProperties}
            >
              <div className={styles["map-city__label"]}>
                <div
                  className={`${styles["map-city__sign"]} ${styles.anim} ${styles["anim-grow"]}`}
                  data-icon={city.icon}
                >
                  {city.name}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
