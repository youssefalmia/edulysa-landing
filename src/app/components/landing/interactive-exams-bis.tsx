"use client"

import { motion } from "framer-motion"
import { CheckCircle, Clock, BarChart, Activity, Gem } from "lucide-react"

export default function InteractiveExams() {
  const featureVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const featureItemVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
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
          Examens <span className="text-blue-600">interactifs</span>
        </h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
          Des exercices réalistes avec correction immédiate pour progresser efficacement
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Mock Exam Interface */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
            viewport={{ once: true, amount: 0.3 }}
            className="bg-white rounded-2xl shadow-xl border-2 border-blue-100 overflow-hidden"
          >
            <div className="bg-blue-600 text-white p-4">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-lg">Exercice de mathématiques</h3>
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  <span>12:45</span>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="mb-6">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-bold text-gray-800">Question 3/10</h4>
                  <div className="flex items-center gap-1 text-sm text-purple-600 font-medium">
                    <Gem className="h-4 w-4 text-purple-500" />
                    <span>250 gems</span>
                  </div>
                </div>
                <p className="text-gray-700 mb-4">Résoudre l'équation suivante : 2x + 5 = 15</p>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-blue-50 hover:border-blue-300 cursor-pointer transition-colors">
                    <div className="w-5 h-5 rounded-full border-2 border-gray-300"></div>
                    <span>x = 5</span>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-lg border-2 border-green-500 bg-green-50 cursor-pointer">
                    <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center text-white">
                      <CheckCircle className="h-4 w-4" />
                    </div>
                    <span className="font-medium">x = 5</span>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-blue-50 hover:border-blue-300 cursor-pointer transition-colors">
                    <div className="w-5 h-5 rounded-full border-2 border-gray-300"></div>
                    <span>x = 10</span>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:bg-blue-50 hover:border-blue-300 cursor-pointer transition-colors">
                    <div className="w-5 h-5 rounded-full border-2 border-gray-300"></div>
                    <span>x = 7.5</span>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 p-4 rounded-lg border border-green-200 mb-6">
                <h5 className="font-bold text-green-800 flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  Correct !
                </h5>
                <p className="text-green-700 text-sm mt-1">
                  Pour résoudre 2x + 5 = 15, on soustrait 5 des deux côtés : 2x = 10, puis on divise par 2 : x = 5
                </p>
              </div>

              <div className="flex justify-between">
                <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors">
                  Précédent
                </button>
                <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                  Suivant
                </button>
              </div>
            </div>
          </motion.div>

          {/* Features */}
          <motion.div
            className="flex flex-col gap-6"
            variants={featureVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {[
              {
                icon: <Clock className="h-8 w-8 text-blue-500" />,
                title: "📝 Simulation d'examen avec timer",
                description:
                  "Des exercices chronométrés qui reproduisent les conditions réelles d'examen pour une préparation optimale.",
              },
              {
                icon: <CheckCircle className="h-8 w-8 text-green-500" />,
                title: "✅ Correction immédiate après chaque question",
                description:
                  "Feedback instantané avec explications détaillées pour comprendre ses erreurs et progresser rapidement.",
              },
              {
                icon: <BarChart className="h-8 w-8 text-purple-500" />,
                title: "📊 Note finale affichée avec échelle visuelle",
                description:
                  "Visualisation claire des résultats et positionnement par rapport aux objectifs d'apprentissage.",
              },
              {
                icon: <Activity className="h-8 w-8 text-orange-500" />,
                title: "🚦 Évaluation du niveau mise à jour automatiquement",
                description:
                  "Adaptation continue de la difficulté des exercices en fonction des performances de l'élève.",
              },
              {
                icon: <Gem className="h-8 w-8 text-purple-500" />,
                title: "💎 Débloque des examens avec tes Lysa Gems",
                description:
                  "Utilise tes gems pour accéder à des examens spéciaux et gagner encore plus de récompenses.",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={featureItemVariants}
                className="bg-white rounded-xl p-5 shadow-md border border-blue-100 hover:shadow-lg transition-all"
              >
                <div className="flex gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg h-fit">{feature.icon}</div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-2">{feature.title}</h4>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
