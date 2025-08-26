"use client"

import { PlatformStatisticsDTO, TopUserStatsDTO } from "@/app/types/stats";
import { motion } from "framer-motion"
import { Users, BookOpen, Medal } from "lucide-react"
import { useEffect, useState } from "react"
import { useTranslations } from "next-intl";

export default function LiveStats() {
  const t = useTranslations("stats");
 
  const [topStudents, setTopStudents] = useState<TopUserStatsDTO[]>([
    {
      userId: "1",
      firstName: "Alice",
      lastName: "Smith",
      avatar: "/images/alice.jpg",
      gradeLabel: "A",
      totalQuestions: 120,
    },
    {
      userId: "2",
      firstName: "Bob",
      lastName: "Johnson",
      avatar: "/images/bob.jpg",
      gradeLabel: "B",
      totalQuestions: 100,
    },
    {
      userId: "3",
      firstName: "Charlie",
      lastName: "Brown",
      avatar: "/images/charlie.jpg",
      gradeLabel: "C",
      totalQuestions: 80,
    },
  ]);

  const [platformStats, setPlatformStats] = useState<PlatformStatisticsDTO>({
    totalUsers: 5000,
    totalLevels: 200,
    completedExercises: 15000,
  });
  
  const gradientColors = [
    "from-yellow-400 to-yellow-300", // 🥇
    "from-gray-400 to-gray-300",     // 🥈
    "from-amber-700 to-amber-600",   // 🥉
  ]
  
  const filteredTopStudents = topStudents
    ?.filter((student) => !!student.userId)
    .slice(0, 3)
    .map((student, index) => ({
      ...student,
      color: gradientColors[index],
    }))
  

  
  const statsVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const statItemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
  }

  const numberVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
        delay: 0.2,
      },
    },
  }

  return (
    <div className="py-20 px-6 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
          {t("title.left")} <span className="text-blue-600">{t("title.right")}</span>
        </h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          variants={statsVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div
            variants={statItemVariants}
            className="bg-white rounded-2xl p-6 shadow-lg border-2 border-blue-100 text-center"
          >
            <div className="bg-blue-50 p-4 rounded-full inline-block mb-4">
              <Users className="h-8 w-8 text-blue-500" />
            </div>
            <motion.h3 variants={numberVariants} className="text-4xl font-bold text-blue-600 mb-2">
              {platformStats?.totalUsers}
            </motion.h3>
            <p className="text-gray-600">{t("users")}</p>
          </motion.div>

          <motion.div
            variants={statItemVariants}
            className="bg-white rounded-2xl p-6 shadow-lg border-2 border-blue-100 text-center"
          >
            <div className="bg-blue-50 p-4 rounded-full inline-block mb-4">
              <BookOpen className="h-8 w-8 text-blue-500" />
            </div>
            <motion.h3 variants={numberVariants} className="text-4xl font-bold text-blue-600 mb-2">
            {platformStats?.totalLevels}
            </motion.h3>
            <p className="text-gray-600">{t("levels")}</p>
          </motion.div>

          <motion.div
            variants={statItemVariants}
            className="bg-white rounded-2xl p-6 shadow-lg border-2 border-blue-100 text-center"
          >
            <div className="bg-blue-50 p-4 rounded-full inline-block mb-4">
              <Medal className="h-8 w-8 text-blue-500" />
            </div>
            <motion.h3 variants={numberVariants} className="text-4xl font-bold text-blue-600 mb-2">
            {platformStats?.completedExercises}
            </motion.h3>
            <p className="text-gray-600">{t("exercises")}</p>
          </motion.div>
        </motion.div>

        <h3 className="text-2xl font-bold text-center mb-8 text-gray-800">{t("top3")}</h3>

        <div className="flex flex-col md:flex-row justify-center items-center md:items-end gap-6 max-w-3xl mx-auto">
          {filteredTopStudents?.map((student, index) => {
            const heights = ["h-72", "h-64", "h-60"]
            const positions = [ "order-1","order-2", "order-3"]
            const medals = ["🥇", "🥈",  "🥉"]

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true, amount: 0.3 }}
                className={`${positions[index]} ${heights[index]} w-full md:w-1/3 max-w-xs bg-white rounded-2xl shadow-lg border-2 border-blue-100 overflow-hidden`}
              >
                <div className={`h-1/3 bg-gradient-to-r ${student.color} flex items-center justify-center`}>
                  <span className="text-4xl">{medals[index]}</span>
                </div>
                <div className="p-6 flex flex-col items-center -mt-10">
                  <div className="w-20 h-20 rounded-full border-4 border-white shadow-md overflow-hidden bg-blue-100">
                    <img
                      src={student?.avatar || "/icons/profilplaceholder.webp"}
                      alt={student.firstName + " " + student.lastName.slice(0,1).toUpperCase()}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h4 className="text-xl font-bold mt-2 text-gray-800">{student.firstName + " " + student.lastName.slice(0,1).toUpperCase()}</h4>
                  {student.gradeLabel && (
            <div className="text-sm text-gray-500 font-medium">{t(`grade.${student.gradeLabel}`)}</div>
          )}
                  <div className="flex items-center gap-2 mt-1">
                    <BookOpen className="h-5 w-5 text-blue-500" />
                    <p className="font-medium">{student.totalQuestions} {t("exercisesCount")}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
