import type { CSSProperties } from "react"
import styles from "./rotating-carousel.module.css"

interface RotatingCarouselProps {
  images?: string[]
}

const DEFAULT_IMAGES = [
  "/Morocco/cover.jpg",
  "/new zealand/cover.jpg",
  "/Tokyo/cover.jpg",
  "/Bali/cover.jpeg",
  "/Iceland/cover.jpg",
  "/Taishan/cover.jpg",
]

export function RotatingCarousel({ images = DEFAULT_IMAGES }: RotatingCarouselProps) {
  const quantity = images.length

  return (
    <div className={styles.wrapper}>
      <div className={styles.inner}>
        {images.map((src, index) => (
          <div
            key={`${src}-${index}`}
            className={styles.card}
            style={
              {
                "--index": index,
                "--quantity": quantity,
                "--color-card": "255, 255, 255",
              } as CSSProperties
            }
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.img} src={src} alt="" />
          </div>
        ))}
      </div>
    </div>
  )
}
