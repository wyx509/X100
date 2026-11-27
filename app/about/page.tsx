"use client"

import Image from "next/image"
import { ArrowRight, Camera, Globe, Award, Users } from "lucide-react"
import { motion } from "framer-motion"
import AnimatedButton from "@/components/animated-button"

export default function AboutPage() {
  return (
    <div className="min-h-screen flowy-page">
      {/* Hero Section */}
      <section className="relative h-[50vh] w-full">
        <Image
          src="/Iceland/iceland-7.jpg?height=800&width=1920"
          alt="关于 X100"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <motion.div
          className="absolute inset-0 flex flex-col justify-center items-center text-center p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl text-white mb-4">关于我</h1>
          <p className="text-white/90 text-lg max-w-2xl">镜头背后的故事</p>
        </motion.div>
      </section>
      <div className="header-height"></div>

      {/* Bio Section */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            className="relative h-[600px] rounded-2xl overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Image
              src="/Iceland/iceland-12.jpg?height=1200&width=800"
              alt="摄影师肖像"
              fill
              className="object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl mb-6">摄影之旅</h2>
            <p className="text-primary mb-4">
              我是一名职业摄影师，拥有十余年经验，用镜头记录世界各地的瞬间。我对摄影的热爱始于一次穿越东南亚的背包旅行，在那里我发现了视觉叙事的力量。
            </p>
            <p className="text-primary mb-4">
              从那以后，我走遍了三十多个国家，记录风景、文化与城市风貌。我的作品曾登上《国家地理》《康泰纳仕旅行者》和《VOGUE》等刊物。
            </p>
            <p className="text-primary mb-6">
              我相信摄影有能力连结不同文化的人们，唤起大家对世界的珍视。我拍下的每一张照片，都希望讲述一个故事、触动一份情感。
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <Camera size={20} className="text-primary" />
                <span className="text-primary">富士 X100VI 与徕卡 M10</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe size={20} className="text-primary" />
                <span className="text-primary">三十多个国家</span>
              </div>
              <div className="flex items-center gap-2">
                <Award size={20} className="text-primary" />
                <span className="text-primary">屡获殊荣</span>
              </div>
              <div className="flex items-center gap-2">
                <Users size={20} className="text-primary" />
                <span className="text-primary">工作坊与指导</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-16 px-4 md:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            className="text-3xl md:text-4xl mb-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            我的摄影理念
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "真实",
                description:
                  "我相信捕捉真实瞬间、讲述真实故事。我的创作专注于在真实中发现美，而非刻意营造完美场景。",
              },
              {
                title: "连结",
                description:
                  "摄影创造连结——观者与主体之间、文化与文化之间、人与人之间。我努力通过作品促进这些连结。",
              },
              {
                title: "尊重",
                description:
                  "我以深深的敬意对待每一个环境与主体。这意味着尊重文化、尊重自然，也尊重我有幸记录下的故事。",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                className="text-primary dark:text-primary-secondary bg-primary-secondary dark:bg-primary p-8 rounded-2xl shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
              >
                <h3 className="text-primary-secondary dark:text-primary-foreground text-xl mb-4">{item.title}</h3>
                <p className="text-primary-secondary dark:text-primary-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 px-4 md:px-8 max-w-5xl mx-auto">
        <motion.h2
          className="text-3xl md:text-4xl mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          我的历程
        </motion.h2>
        <div className="space-y-12">
          {[
            {
              year: "2013",
              title: "首次个展",
              description:
                "在纽约举办了我的首场摄影展，展出来自北美各地的风景作品。",
            },
            {
              year: "2015",
              title: "登上《国家地理》",
              description:
                "我关于原住民社群的系列作品被《国家地理》刊载，成为职业生涯的重要里程碑。",
            },
            {
              year: "2018",
              title: "出版摄影集",
              description:
                '出版了首本摄影集《视角》，收录了十年的旅行摄影作品。',
            },
            {
              year: "2020",
              title: "摄影工作坊",
              description:
                "开始开设摄影工作坊与指导课程，与有志于摄影的人们分享知识与技巧。",
            },
            {
              year: "至今",
              title: "持续创作",
              description:
                "目前正在进行长期纪实项目，聚焦环境保护与文化传承。",
            },
          ].map((item, index) => (
            <motion.div
              key={item.year}
              className="flex flex-col md:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="md:w-1/4">
                <h3 className="text-xl">{item.year}</h3>
              </div>
              <div className="md:w-3/4">
                <h4 className="font-medium text-2xl mb-2">{item.title}</h4>
                <p className="text-primary">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="min-w-[90%] justify-self-center mr-4 ml-4 py-20 my-20 px-4 md:px-8 rounded-3xl border-[1px] border-border">
        <motion.div
          className="max-w-7xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-primary text-3xl md:text-4xl mb-6">一起合作？</h2>
          <p className="text-primary max-w-2xl mx-auto mb-8">
            无论你想收藏作品、洽谈授权，还是定制摄影项目，都欢迎与我联系。
          </p>
          <AnimatedButton href="/contact" variant="primary" icon={<ArrowRight size={18} />}>
            联系我
          </AnimatedButton>
        </motion.div>
      </section>
    </div>
  )
}
