"use client"

import { Suspense } from "react"
import Image from "next/image"
import CollectionGrid from "@/components/collection-grid"
import TagFilters from "@/components/tag-filters"
import Loading from "@/components/loading"
import { motion } from "framer-motion"
import { RotatingCarousel } from "@/components/rotating-carousel"

export default function ShowcasePage() {
  return (
    <div className="min-h-screen flowy-page">
      {/* Spacer for header
      <div className="header-height"></div> */}

      {/* Hero Section */}
      <section className="relative min-h-[50vh] w-full">
        <Image
          src="/Morocco/morocco-11.jpg?height=800&width=1920"
          alt="摄影系列展示"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-center gap-8 px-4 py-12 md:flex-row md:py-16">
          <motion.div
            className="flex-1 text-center md:text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl text-white mb-4">摄影系列</h1>
            <p className="text-white/90 text-lg max-w-2xl">
              探索我来自世界各地的多元摄影作品
            </p>
          </motion.div>
          {/* 3D 旋转轮播：展示 showcase 系列封面图 */}
          <div className="h-[340px] w-full max-w-[520px]">
            <RotatingCarousel />
          </div>
        </div>
      </section>

      {/* Tags - Centered */}
      <motion.section
        className="py-8 px-4 md:px-8 max-w-7xl mx-auto mt-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="flex justify-center mb-8">
          <TagFilters />
        </div>
      </motion.section>

      {/* Collections Grid */}
      <section className="py-8 px-4 md:px-8 max-w-7xl mx-auto pb-20">
        <Suspense fallback={<Loading />}>
          <CollectionGrid />
        </Suspense>
      </section>
    </div>
  )
}
