import { motion } from "framer-motion"
import styles from "./rotating-words.module.css"

// 5 个词对应动画的 0% / -100% / -200% / -300% / -400% 五个停留位置
const WORDS = ["Capturing", "Creating", "Exploring", "Inspiring", "Storytelling"]

export function RotatingWords() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.45 }}
    >
      <div className={styles.card}>
        <div className={styles.loader}>
          <div className={styles.words}>
            {WORDS.map((word) => (
              <span key={word} className={styles.word}>
                {word}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
