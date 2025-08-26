"use client"

import { motion } from "framer-motion"
import { CheckCircle, Clock, BarChart, Gem } from "lucide-react"
import { useTranslations } from "next-intl";

export default function InteractiveExams() {
  const t = useTranslations("exams");

  const features = [
    {
      icon: <Clock className="h-7 w-7 text-blue-500" />,
      title: t("f1.title"),
      description: t("f1.desc"),
    },
    {
      icon: <CheckCircle className="h-7 w-7 text-green-500" />,
      title: t("f2.title"),
      description: t("f2.desc"),
    },
    {
      icon: <BarChart className="h-7 w-7 text-purple-500" />,
      title: t("f3.title"),
      description: t("f3.desc"),
    },
    {
      icon: <Gem className="h-7 w-7 text-pink-500" />,
      title: t("f4.title"),
      description: t("f4.desc"),
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  }

  return (
    <div className="py-20 px-6 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
          {t("title.left")} <span className="text-blue-600">{t("title.right")}</span>
        </h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
          {t("subtitle")}
        </p>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-blue-100"
            >
              <div className="bg-blue-50 p-4 rounded-xl inline-block mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
