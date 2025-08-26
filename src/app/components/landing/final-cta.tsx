"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Gem, Heart } from "lucide-react";
import { useTranslations } from "next-intl";

export default function FinalCta() {
  const router = useRouter();
  const t = useTranslations("finalCta");

  const handlePricingClick = () => {
    // Scroll to the next section instead of showing mascot greeting
    const howItWorksSection = document.querySelector("#pricing")
    if (howItWorksSection) {
      howItWorksSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleSeeLandingClick = () => {
    const landingSection = document.querySelector("#landing");
    const startButton = document.querySelector("#start-button");
  
    if (!landingSection || !startButton) return;
  
    // Scroll smoothly to the section
    landingSection.scrollIntoView({ behavior: "smooth" });
  
    // Observe when landing section is fully visible
    const observer = new IntersectionObserver(
      (entries, observer) => {
        if (entries[0].isIntersecting) {
          // Add a short delay before triggering click
          setTimeout(() => {
            (startButton as HTMLButtonElement).click();
            observer.disconnect(); // Cleanup
          }, 700); // 500ms delay after it becomes visible
        }
      },
      { threshold: 1.0 } // Fully in view
    );
  
    observer.observe(landingSection);
  };
  
  

  const handleStartClick = () => {
    // This would typically navigate to the signup or start page
    // For now, we'll just log the action
    console.log("Start button clicked");
  };

  return (
    <div className="py-20 px-6 bg-gradient-to-b from-blue-50 to-blue-100">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
            {t("title.left")} <span className="text-blue-600">{t("title.middle")}</span> {t("title.right")}
          </h2>
          <p className="text-lg text-gray-700 mb-10 max-w-2xl mx-auto">
            {t("subtitle.line1")}<br />
            {t("subtitle.line2")}
          </p>

          <div className="relative">
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotate: [0, 5, 0, -5, 0],
              }}
              transition={{
                duration: 5,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
              }}
              className="absolute -top-20 right-0 md:right-20 opacity-70 hidden md:block"
            >
              <img
                src="/images/logoEdulysa.webp"
                alt="Edulysa Logo"
                className="h-16 w-16 md:h-24 md:w-24"
              />
            </motion.div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleSeeLandingClick}
                className="px-8 py-4 text-xl font-bold text-white bg-blue-500 rounded-full shadow-lg transition-transform transform hover:scale-105 active:scale-95 border-4 border-blue-600 hover:bg-blue-400 hover:shadow-xl flex items-center justify-center gap-2"
              >
                <Gem className="h-5 w-5" /> {t("cta.startFree")}
              </button>
              <button
                onClick={handlePricingClick}
                className="px-8 py-4 text-xl font-bold text-white bg-purple-500 rounded-full shadow-lg transition-transform transform hover:scale-105 active:scale-95 border-4 border-purple-600 hover:bg-purple-400 hover:shadow-xl flex items-center justify-center gap-2"
              >
                <Heart className="h-5 w-5" /> {t("cta.viewPacks")}
              </button>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4 text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <span className="text-blue-500">✓</span> {t("badges.noCommitment")}
            </span>
            <span className="flex items-center gap-1">
              <span className="text-blue-500">✓</span> {t("badges.allLevels")}
            </span>
            <span className="flex items-center gap-1">
              <span className="text-blue-500">✓</span> {t("badges.support")}
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
