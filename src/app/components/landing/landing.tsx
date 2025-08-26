"use client";


import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useRouter } from "next/navigation";
import MainStartButton from "./main-start-button";

export default function Landing({ onStart }: { onStart: () => void }) {
  const router = useRouter();
  const currentUser = null; // Replace with actual user fetching logic

  const handleSeeLandingClick = () => {
    const howItWorksSection = document.querySelector("#how-it-works");
    if (howItWorksSection) {
      howItWorksSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const shouldRedirectToHome =
    currentUser

  return (
    <div
      id="landing"
      className="relative min-h-screen flex items-center justify-center"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-200 via-blue-50 to-white opacity-50 z-0" />
      <div className="relative z-10 py-24 px-6 md:px-12 lg:px-24 w-full">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-8 md:gap-14 w-full text-center lg:text-left">
            {/* 🎨 Mascot Image */}
            <div className="relative flex justify-center w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg order-first lg:order-last">
              <img
                src="/images/logoEdulysa.webp"
                alt="Edulysa Mascot"
                className="h-48 w-48 sm:h-56 sm:w-56 md:h-64 md:w-64 lg:h-72 lg:w-72 animate-float"
              />
            </div>

            {/* 📖 Welcome Text & Buttons */}
            <div className="flex flex-col items-center lg:items-start space-y-5 w-full">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
                🚀 Ta réussite{" "}
                <span className="text-blue-600">commence ici.</span>
              </h2>
              <p className="text-base sm:text-lg text-gray-700 max-w-sm sm:max-w-md md:max-w-lg">
                Des exercices personnalisés et fun pour progresser à ton rythme.
                Prêt à relever le défi ?
              </p>

              {/* 🔹 Conditional Buttons */}
              <div className="flex flex-col sm:flex-row sm:space-x-4 w-full max-w-sm sm:max-w-none">
                <MainStartButton onStart={onStart} />
                {!shouldRedirectToHome && (
                  <button
                    onClick={() => router.push("/login")}
                    className="w-full sm:w-auto flex-1 py-3 text-lg font-semibold text-gray-700 bg-white border border-gray-300 rounded-full shadow-sm hover:bg-gray-100 transition-all mt-4 sm:mt-0"
                  >
                    🔐 J'ai déjà un compte
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.8,
            type: "spring",
            stiffness: 100,
          }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-gray-600 animate-bounce cursor-pointer"
          onClick={handleSeeLandingClick}
        >
          <ArrowDown className="h-6 w-6" />
        </motion.div>
      </div>
    </div>
  );
}
