"use client"

import { motion } from "framer-motion"
import { BookOpen, LineChart, Lock, Users } from "lucide-react"

export default function ForParents() {
  const features = [
    {
      icon: <BookOpen className="h-10 w-10 text-blue-500" />,
      title: "📚 Un programme conforme au système éducatif tunisien",
      description: "Chaque exercice suit fidèlement les programmes officiels pour garantir à votre enfant une progression solide et adaptée à son niveau scolaire.",
    },
    {
      icon: <LineChart className="h-10 w-10 text-green-500" />,
      title: "📈 Suivi en temps réel de ses progrès",
      description: "Gardez un œil sur l’évolution de votre enfant, identifiez ses points forts et les notions à renforcer pour mieux l’accompagner.",
    },
    {
      icon: <Lock className="h-10 w-10 text-purple-500" />,
      title: "🔒 Données protégées, esprit tranquille",
      description: "Les informations personnelles de votre enfant sont bien protégées. Nous respectons les règles de confidentialité.",
    },
    {
      icon: <Users className="h-10 w-10 text-orange-500" />,
      title: "🧑‍🏫 Créé main dans la main avec des enseignants",
      description: "Des experts de l’éducation ont collaboré à chaque étape pour vous garantir un contenu sérieux, pédagogique… et motivant !",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  }

  return (
    <div className="py-20 px-6 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
          Pour les <span className="text-blue-600">parents</span>
        </h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
          Avec Edulysa, votre enfant apprend en toute sécurité, à son rythme, et avec plaisir.
        </p>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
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
              <div className="bg-blue-50 p-4 rounded-xl inline-block mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
