"use client";

import { motion } from "framer-motion";
import { Heart, Flame, Trophy, Gem, Clock } from "lucide-react";

export default function ProgressionSystem() {
  return (
    <div className="py-20 px-6 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
          Système de <span className="text-blue-600">progression</span>
        </h2>

        <div className="bg-white rounded-3xl shadow-xl border-2 border-blue-200 p-6 md:p-10 max-w-4xl mx-auto">
          {/* User Profile */}
          <div className="flex flex-col md:flex-row items-center gap-6 mb-10">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true, amount: 0.3 }}
              className="relative"
            >
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                <img
                  src="/icons/profilplaceholder.webp?height=128&width=128"
                  alt="Avatar"
                  className="w-20 h-20 md:w-28 md:h-28 rounded-full border-4 border-white"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-white text-sm font-bold rounded-full w-10 h-10 flex items-center justify-center border-2 border-white shadow-md">
                12
              </div>
            </motion.div>

            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-gray-800">
                Niveau Explorateur
              </h3>
              <div className="mt-2 bg-gray-200 rounded-full h-4 w-full max-w-xs">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "65%" }}
                  transition={{ duration: 1, delay: 0.3 }}
                  viewport={{ once: true, amount: 0.3 }}
                  className="bg-blue-500 h-4 rounded-full"
                />
              </div>
              <div className="flex items-center text-sm text-gray-600 mt-1">
                <span>650 / 1000 XP</span>
                <img
                  src="/icons/exp.webp"
                  alt="Icône XP"
                  className="ms-1 mb-0 w-5 h-5 inline-block"
                />
                <span className="ms-1">pour le niveau 13</span>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Hearts */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true, amount: 0.3 }}
              className="bg-gradient-to-br from-pink-50 to-red-50 rounded-2xl p-6 border border-red-100 shadow-md"
            >
              <div className="flex items-center gap-3 mb-3">
                {/* <Heart className="h-6 w-6 text-red-500 fill-red-500" /> */}
                <img
                  src="/icons/heart.png"
                  alt="Streak Flame"
                  className="w-8 h-8 -m-2 me-0"
                />
                <h4 className="font-bold text-gray-800">Cœurs restants</h4>
              </div>
              <div className="flex gap-2">
                {[1, 2, 3, 4].map((_, i) => (
                  <Heart
                    key={i}
                    className="h-8 w-8 text-red-500 fill-red-500"
                  />
                ))}
                <Heart key={5} className="h-8 w-8 text-gray-300" />
              </div>
              <div className="flex items-center gap-1 mt-2 text-sm text-gray-600">
                <Clock className="h-4 w-4 text-gray-500" />
                <span>Recharge dans 4h</span>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                On les utilise pour tenter des exercices. Tu perds un cœur en cas d'erreur.
              </p>
            </motion.div>

            {/* Streak */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true, amount: 0.3 }}
              className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl p-6 border border-orange-100 shadow-md"
            >
              <div className="flex items-center gap-3 mb-3">
                <img
                  src="/icons/streakfire.webp"
                  alt="Streak Flame"
                  className="w-11 h-11 -m-2"
                />
                <h4 className="font-bold text-gray-800">
                  Streak de jours actifs
                </h4>
              </div>
              <div className="flex items-end gap-1 h-16">
                {[3, 5, 2, 4, 7, 6, 8].map((height, i) => (
                  <div
                    key={i}
                    className={`w-6 rounded-t-md ${
                      i === 6 ? "bg-orange-500" : "bg-orange-300"
                    }`}
                    style={{ height: `${height * 10}%` }}
                  />
                ))}
              </div>
              <p className="text-sm text-gray-600 mt-2">🔥 Streak en cours</p>
              <p className="text-xs text-gray-500 mt-1">
                Reste actif chaque jour pour débloquer des récompenses.
              </p>
            </motion.div>

            {/* Gems */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true, amount: 0.3 }}
              className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-6 border border-purple-100 shadow-md"
            >
              <div className="flex items-center gap-3 mb-3">
                <img
                  src="/icons/lysagem.webp"
                  alt="Magical Gem"
                  className="w-10 h-10 -m-3"
                />
                <h4 className="font-bold text-gray-800">Lysa Gems</h4>
              </div>
              <p className="text-3xl font-bold text-sky-600">1120</p>
              <div className="flex items-center gap-2 mt-2">
                <Trophy className="h-5 w-5 text-yellow-500" />
                <p className="text-sm text-gray-600">
                  Débloque des examens et séries
                </p>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Gagne des Lysa Gems en jouant, en progressant, et en gardant ton streak.
              </p>
            </motion.div>
          </div>

          {/* Achievements */}
          {/* <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
            className="mt-8"
          >
            <h4 className="font-bold text-gray-800 mb-4">Succès débloqués</h4>
            <div className="flex flex-wrap gap-4">
              {["🚀", "🧠", "⭐", "🔥", "💯"].map((emoji, i) => (
                <div
                  key={i}
                  className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-400 to-blue-500 flex items-center justify-center text-2xl shadow-md"
                >
                  {emoji}
                </div>
              ))}
              <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center text-2xl opacity-50">
                🏆
              </div>
              <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center text-2xl opacity-50">
                🎯
              </div>
            </div>
          </motion.div> */}
        </div>
      </div>
    </div>
  );
}
