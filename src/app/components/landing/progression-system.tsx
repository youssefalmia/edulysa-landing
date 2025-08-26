"use client";

import { motion } from "framer-motion";
import { Heart, Flame, Trophy, Gem, Clock } from "lucide-react";
import { useTranslations } from "next-intl";

export default function ProgressionSystem() {
  const t = useTranslations("progress");

  return (
    <div className="py-20 px-6 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
          {t("title.left")} <span className="text-blue-600">{t("title.right")}</span>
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
              <h3 className="text-2xl font-bold text-gray-800">{t("levelTitle")}</h3>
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
                <span>{t("xpProgress", { current: 650, total: 1000 })}</span>
                <img
                  src="/icons/exp.webp"
                  alt="XP"
                  className="ms-1 mb-0 w-5 h-5 inline-block"
                />
                <span className="ms-1">{t("forLevel", { level: 13 })}</span>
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
                <img src="/icons/heart.png" alt="Heart" className="w-8 h-8 -m-2 me-0" />
                <h4 className="font-bold text-gray-800">{t("hearts.title")}</h4>
              </div>
              <div className="flex gap-2">
                {[1, 2, 3, 4].map((_, i) => (
                  <Heart key={i} className="h-8 w-8 text-red-500 fill-red-500" />
                ))}
                <Heart key={5} className="h-8 w-8 text-gray-300" />
              </div>
              <div className="flex items-center gap-1 mt-2 text-sm text-gray-600">
                <Clock className="h-4 w-4 text-gray-500" />
                <span>{t("hearts.recharge", { hours: 4 })}</span>
              </div>
              <p className="text-xs text-gray-500 mt-2">{t("hearts.desc")}</p>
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
                <img src="/icons/streakfire.webp" alt="Streak" className="w-11 h-11 -m-2" />
                <h4 className="font-bold text-gray-800">{t("streak.title")}</h4>
              </div>
              <div className="flex items-end gap-1 h-16">
                {[3, 5, 2, 4, 7, 6, 8].map((height, i) => (
                  <div
                    key={i}
                    className={`w-6 rounded-t-md ${i === 6 ? "bg-orange-500" : "bg-orange-300"}`}
                    style={{ height: `${height * 10}%` }}
                  />
                ))}
              </div>
              <p className="text-sm text-gray-600 mt-2">🔥 {t("streak.current")}</p>
              <p className="text-xs text-gray-500 mt-1">{t("streak.desc")}</p>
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
                <img src="/icons/lysagem.webp" alt="Gem" className="w-10 h-10 -m-3" />
                <h4 className="font-bold text-gray-800">{t("gems.title")}</h4>
              </div>
              <p className="text-3xl font-bold text-sky-600">1120</p>
              <div className="flex items-center gap-2 mt-2">
                <Trophy className="h-5 w-5 text-yellow-500" />
                <p className="text-sm text-gray-600">{t("gems.unlock")}</p>
              </div>
              <p className="text-xs text-gray-500 mt-1">{t("gems.desc")}</p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
