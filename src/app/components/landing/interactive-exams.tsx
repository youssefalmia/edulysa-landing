"use client"

import { motion } from "framer-motion"
import { CheckCircle, Clock, BarChart, Gem } from "lucide-react"

export default function InteractiveExams() {
  const features = [
    {
      icon: <Clock className="h-7 w-7 text-blue-500" />,
      title: "📝 Simulation d'examen avec timer",
      description:
        "Des exercices chronométrés qui reproduisent les conditions réelles d'examen pour une préparation optimale.",
    },
    {
      icon: <CheckCircle className="h-7 w-7 text-green-500" />,
      title: "✅ Correction immédiate après la fin de l'examen",
      description:
        "Feedback instantané avec explications détaillées pour comprendre ses erreurs et progresser rapidement.",
    },
    {
      icon: <BarChart className="h-7 w-7 text-purple-500" />,
      title: "📊 Note finale affichée avec échelle visuelle",
      description:
        "Visualisation claire des résultats avec un barème similaire aux examens réels.",
    },
    {
      icon: <Gem className="h-7 w-7 text-pink-500" />,
      title: "💎 Débloque des examens avec tes Lysa Gems",
      description:
        "Utilise tes gems pour accéder à des examens spéciaux et gagner encore plus de récompenses.",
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
          Examens <span className="text-blue-600">interactifs</span>
        </h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
          Des examens réalistes avec correction immédiate pour progresser efficacement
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
