"use client"

import { motion } from "framer-motion"
import { Mail, Facebook, Instagram } from "lucide-react"
import { useTranslations } from "next-intl";

export default function Contact() {
  const t = useTranslations("contact");

  const contactLinks = [
    {
      icon: <Mail className="h-5 w-5" />,
      label: "Email",
      href: "mailto:edulysa.com@gmail.com",
      value: "edulysa.com@gmail.com",
    },
    {
      icon: <Facebook className="h-5 w-5" />,
      label: "Facebook",
      href: "https://www.facebook.com/people/EduLysa/61566908395096/",
      value: "edulysa",
    },
    {
      icon: <Instagram className="h-5 w-5" />,
      label: "Instagram",
      href: "https://www.instagram.com/edu.lysa/",
      value: "@edu.lysa",
    },
  ]

  return (
    <div className="py-16 px-6 bg-blue-100">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold mb-6 text-gray-800">
            {t("title.left")} <span className="text-blue-600">{t("title.right")}</span>
          </h3>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 mt-8">
            {contactLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-5 py-3 bg-white rounded-xl shadow-md hover:shadow-lg transition-all hover:-translate-y-1 border border-blue-200"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="bg-blue-50 p-2 rounded-full text-blue-500">{link.icon}</div>
                <div className="text-left">
                  <div className="text-xs text-gray-500">{link.label}</div>
                  <div className="text-sm font-medium text-gray-700">{link.value}</div>
                </div>
              </motion.a>
            ))}
          </div>

          <p className="text-sm text-gray-600 mt-10">© {new Date().getFullYear()} Edulysa. {t("copyright")}</p>
        </motion.div>
      </div>
    </div>
  )
}
