"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { BookOpen, Award, Trophy, Sparkles } from "lucide-react";

export default function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);

  const steps = [
    {
      icon: <BookOpen className="h-10 w-10 text-purple-500" />,
      title: "🧠 Choisis ton niveau scolaire",
      description:
        "Sélectionne ta classe (7e, 8e, 9e, 1ère, etc.) et accède à un contenu adapté au programme.",
    },
    {
      icon: <Sparkles className="h-10 w-10 text-yellow-500" />,
      title: "🎮 Accomplis des exercices ludiques",
      description:
        "Fais des exercices interactifs, passe des niveaux et progresse tout en t’amusant.",
    },
    {
      icon: <Award className="h-10 w-10 text-blue-500" />,
      title: "💎 Gagne de l’XP et des Lysa Gems",
      description:
        "Réponds correctement, gagne de l'expérience, et collecte des Lysa Gems à chaque étape.",
    },
    {
      icon: <Trophy className="h-10 w-10 text-green-500" />,
      title: "🔓 Révisions et examens à débloquer",
      description:
        "Utilise tes Lysa Gems pour accéder à des séries de révision, des examens blancs et plus encore.",
    },
  ];
  

  const cardVariants = {
    offscreen: { opacity: 0, y: 50 },
    onscreen: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        bounce: 0.4,
        duration: 0.8,
        delay: i * 0.1,
      },
    }),
  };

  return (
    <div
      id="how-it-works"
      className="py-20 px-6 bg-gradient-to-b from-white to-blue-50"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
          Comment ça <span className="text-blue-600">fonctionne</span> ?
        </h2>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          ref={containerRef}
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              custom={index}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.3 }}
              variants={cardVariants}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-blue-100 hover:border-blue-300 transform hover:-translate-y-1"
            >
              <div className="bg-blue-50 p-4 rounded-xl inline-block mb-4">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">
                {step.title}
              </h3>
              <p className="text-gray-600">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
