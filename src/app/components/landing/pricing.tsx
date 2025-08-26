"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  X,
  Gem,
  Heart,
  Zap,
  Trophy,
  BarChart3,
  Info,
} from "lucide-react";

const SUBJECTS = [
  { key: "math", label: "Math", emoji: "📐" },
  { key: "fr", label: "Français", emoji: "📝" },
  { key: "en", label: "Anglais", emoji: "📘" },
] as const;

// Segmented engagement options (NOT add-ons)
const CYCLE_OPTIONS = [
  { months: 1, label: "1 mois", discountPct: 0 },
  { months: 3, label: "3 mois", discountPct: 11 },
  { months: 6, label: "6 mois", discountPct: 23 },
  { months: 12, label: "1 an", discountPct: 37 },
] as const;

const HEADER_H = "h-[140px] md:h-[148px]";

const PLAN_DEFS = {
  explorateur: {
    name: "Pack Explorateur",
    emoji: "🚀",
    stepPrices: [11, 9, 7],
    color: {
      header: "from-blue-200 to-blue-100",
      border: "border-blue-400",
      cta: "bg-blue-500 hover:bg-blue-600",
    },
    perks: [
      {
        text: "10 cœurs / jour (régénération 2h)",
        icon: <Heart className="h-4 w-4 text-red-500" />,
      },
      {
        text: "2000 Lysa Gems chaque mois",
        icon: <Gem className="h-4 w-4 text-purple-500" />,
      },
      {
        text: "Accès aux niveaux standards",
        icon: <Trophy className="h-4 w-4 text-yellow-500" />,
      },
      {
        text: "Accès aux séries d'exercices",
        icon: <BarChart3 className="h-4 w-4 text-blue-500" />,
      },
      {
        text: "Statistiques de progression",
        icon: <BarChart3 className="h-4 w-4 text-green-500" />,
      },
      {
        text: "Accès aux examens interactifs",
        icon: <Zap className="h-4 w-4 text-orange-500" />,
      },
    ],
  },
  legendaire: {
    name: "Pack Légendaire",
    emoji: "🦄",
    stepPrices: [19, 15, 12],
    color: {
      header: "from-purple-200 to-purple-100",
      border: "border-purple-400",
      cta: "bg-purple-500 hover:bg-purple-600",
    },
    perks: [
      {
        text: "20 cœurs / jour (régénération 1h)",
        icon: <Heart className="h-4 w-4 text-red-500" />,
      },
      {
        text: "3500 Lysa Gems chaque mois",
        icon: <Gem className="h-4 w-4 text-purple-500" />,
      },
      {
        text: "Accès aux niveaux standards",
        icon: <Trophy className="h-4 w-4 text-yellow-500" />,
      },
      {
        text: "Accès aux séries d'exercices",
        icon: <BarChart3 className="h-4 w-4 text-blue-500" />,
      },
      {
        text: "Statistiques de progression",
        icon: <BarChart3 className="h-4 w-4 text-green-500" />,
      },
      {
        text: "Accès à tous les examens interactifs",
        icon: <Zap className="h-4 w-4 text-orange-500" />,
      },
      {
        text: "Accès anticipé aux nouveautés",
        icon: <Zap className="h-4 w-4 text-pink-500" />,
      },
    ],
  },
} as const;

type PlanKey = keyof typeof PLAN_DEFS;

export default function Pricing() {
  const handleSeeLandingClick = () => {
    const landingSection = document.querySelector("#landing");
    const startButton = document.querySelector("#start-button");
    if (!landingSection || !startButton) return;
    landingSection.scrollIntoView({ behavior: "smooth" });
  };
  const [showInfo, setShowInfo] = useState(false);

  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(["math"]);
  const [cycle, setCycle] = useState(CYCLE_OPTIONS[0]); // segmented control default
  const subjectCount = selectedSubjects.length;

  const toggleSubject = (key: string) => {
    setSelectedSubjects((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  // Animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  const plural = (n: number) => (n > 1 ? "matières" : "matière");

// helper: round to 1 decimal
const r1 = (n: number) => Math.round(n * 10) / 10;

const formatPrice = (n: number) => {
  const rounded = Math.round(n * 10) / 10; // 1 decimal rounding
  return rounded % 1 === 0 ? rounded.toFixed(0) : rounded.toFixed(1);
};

const computePrice = (stepPrices: number[]) => {
  const progressive = Array.from({ length: subjectCount })
    .map((_, i) => stepPrices[Math.min(i, stepPrices.length - 1)])
    .reduce((a, b) => a + b, 0); // monthly sum before discount

  // Round after applying discount
  const monthlyAfterDiscount = r1(progressive * (1 - cycle.discountPct / 100));

  const perMonth = cycle.months > 0 ? monthlyAfterDiscount : 0;
  const total = r1(perMonth * cycle.months);

  // Reference (no discount)
  const refPerMonth = r1(stepPrices[0] * subjectCount);
  const ref = r1(refPerMonth * cycle.months);

  return { total, ref, perMonth, refPerMonth };
};


  const FreeCard = () => (
    <motion.div
      variants={cardVariants}
      className="relative bg-white rounded-2xl shadow-lg border-2 border-gray-300 overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
    >
      <div
        className={`bg-gradient-to-r from-gray-200 to-gray-100 p-6 flex items-center justify-between ${HEADER_H}`}
      >
        <div className="flex flex-col justify-center">
          <h3 className="text-xl font-bold text-gray-800">Pack Découverte</h3>
          <div className="flex items-end mt-1 gap-2">
            <span className="text-2xl mt-3 mb-2 font-extrabold text-gray-900">
              Gratuit
            </span>
          </div>
        </div>
        <div className="text-4xl">📦</div>
      </div>
      <div className="p-6">
        <p className="text-gray-600 mb-6">Idéal pour découvrir la plateforme</p>
        <ul className="space-y-3 mb-8">
          {[
            {
              text: "5 cœurs / jour (régénération 4h)",
              icon: <Heart className="h-4 w-4 text-red-500" />,
              included: true,
            },
            {
              text: "400 Lysa Gems de départ",
              icon: <Gem className="h-4 w-4 text-purple-500" />,
              included: true,
            },
            {
              text: "Accès aux niveaux standards",
              icon: <Trophy className="h-4 w-4 text-yellow-500" />,
              included: true,
            },
            {
              text: "Accès aux séries d'exercices",
              icon: <BarChart3 className="h-4 w-4 text-blue-500" />,
              included: true,
            },
            {
              text: "Statistiques de progression",
              icon: <BarChart3 className="h-4 w-4 text-green-500" />,
              included: true,
            },
            {
              text: "Accès aux examens interactifs",
              icon: <Zap className="h-4 w-4 text-orange-500" />,
              included: false,
            },
            {
              text: "Accès anticipé aux nouveautés",
              icon: <Zap className="h-4 w-4 text-pink-500" />,
              included: false,
            },
          ].map((f, i) => (
            <li key={i} className="flex items-start">
              <span className="mr-2 mt-1">
                {f.included ? (
                  <Check className="h-5 w-5 text-green-500" />
                ) : (
                  <X className="h-5 w-5 text-red-400" />
                )}
              </span>
              <div className="flex items-center">
                <span className="mr-2">{f.icon}</span>
                <span
                  className={f.included ? "text-gray-700" : "text-gray-400"}
                >
                  {f.text}
                </span>
              </div>
            </li>
          ))}
        </ul>
        <button
          onClick={handleSeeLandingClick}
          className="w-full py-3 text-white rounded-full font-bold bg-gray-500 hover:bg-gray-600 active:scale-95 transition"
        >
          Commencer gratuitement
        </button>
      </div>
    </motion.div>
  );

  const PaidPlanCard = ({ planKey }: { planKey: PlanKey }) => {
    const plan = PLAN_DEFS[planKey];
    const { total, ref, perMonth, refPerMonth } = computePrice(plan.stepPrices);
    const disabled = subjectCount === 0;

    const features =
      planKey === "explorateur"
        ? [
            {
              text: "10 cœurs / jour (régénération 2h)",
              icon: <Heart className="h-4 w-4 text-red-500" />,
              included: true,
            },
            {
              text: "2000 Lysa Gems chaque mois",
              icon: <Gem className="h-4 w-4 text-purple-500" />,
              included: true,
            },
            {
              text: "Accès aux niveaux standards",
              icon: <Trophy className="h-4 w-4 text-yellow-500" />,
              included: true,
            },
            {
              text: "Accès aux séries d'exercices",
              icon: <BarChart3 className="h-4 w-4 text-blue-500" />,
              included: true,
            },
            {
              text: "Statistiques de progression",
              icon: <BarChart3 className="h-4 w-4 text-green-500" />,
              included: true,
            },
            {
              text: "Accès aux examens interactifs",
              icon: <Zap className="h-4 w-4 text-orange-500" />,
              included: true,
            },
            {
              text: "Accès anticipé aux nouveautés",
              icon: <Zap className="h-4 w-4 text-pink-500" />,
              included: false,
            },
          ]
        : [
            {
              text: "20 cœurs / jour (régénération 1h)",
              icon: <Heart className="h-4 w-4 text-red-500" />,
              included: true,
            },
            {
              text: "3500 Lysa Gems chaque mois",
              icon: <Gem className="h-4 w-4 text-purple-500" />,
              included: true,
            },
            {
              text: "Accès aux niveaux standards",
              icon: <Trophy className="h-4 w-4 text-yellow-500" />,
              included: true,
            },
            {
              text: "Accès aux séries d'exercices",
              icon: <BarChart3 className="h-4 w-4 text-blue-500" />,
              included: true,
            },
            {
              text: "Statistiques de progression",
              icon: <BarChart3 className="h-4 w-4 text-green-500" />,
              included: true,
            },
            {
              text: "Accès à tous les examens interactifs",
              icon: <Zap className="h-4 w-4 text-orange-500" />,
              included: true,
            },
            {
              text: "Accès anticipé aux nouveautés",
              icon: <Zap className="h-4 w-4 text-pink-500" />,
              included: true,
            },
          ];

    return (
      <motion.div
        variants={cardVariants}
        className={`relative bg-white rounded-2xl shadow-lg border-2 ${plan.color.border} overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}
      >
        {planKey === "explorateur" && (
          <div className="absolute top-0 right-0">
            <div className="bg-yellow-400 text-xs font-bold px-3 py-1 rounded-bl-lg text-white shadow-md">
              POPULAIRE
            </div>
          </div>
        )}

        {/* Header with per-month emphasis, crossed ref in top-right, and compact units line */}
        <div
          className={`bg-gradient-to-r ${plan.color.header} p-6 flex items-center justify-between ${HEADER_H}`}
        >
          <div>
            <h3 className="text-xl font-bold text-gray-800">{plan.name}</h3>

            {/* Main price */}
            <div className="mt-1 relative inline-block">
              <span className="text-2xl font-extrabold text-gray-900">
                {formatPrice(perMonth)} DT
              </span>
              {/* Crossed ref price pinned top-right of this block */}
              {refPerMonth > perMonth && (
                <span className="absolute -top-0 -right-14 text-base font-bold text-red-500 line-through">
                  {formatPrice(refPerMonth)} DT
                </span>
              )}
            </div>

            {/* Units/explanation under the price */}
            <div className="mt-1 text-xs font-semibold text-gray-700">
              Par mois pour {subjectCount} {plural(subjectCount)}
            </div>

            {/* Total line stays minimal */}
            {cycle.months > 1 &&<div className="mt-1 text-xs text-gray-700">
              Soit <span className="font-bold">{formatPrice(total)} DT{" "}</span>
              <span className="text-gray-600">
                /{" "}
                {(cycle.months as number) === 12
                  ? "1 an"
                  : `${cycle.months} mois`}{" "}
                pour {subjectCount} {plural(subjectCount)}
              </span>
            </div>}
          </div>

          <div className="text-4xl">{plan.emoji}</div>
        </div>

        <div className="p-6 relative">
          {subjectCount > 1 && (
            <div className="absolute top-2 right-2 z-20">
              <div
                className="relative group"
                onClick={(e) => {
                  e.stopPropagation(); // ✅ prevents immediate close
                  setShowInfo((v) => !v);
                }}
                aria-label="Informations par matière"
              >
                <Info className="h-4 w-4 text-gray-400 hover:text-blue-500 cursor-pointer" />

                <div
                  onClick={(e) => e.stopPropagation()} // ✅ also prevent closing when clicking inside popover
                  className={[
                    "absolute z-20 w-[220px] px-3 py-2 text-xs rounded-md shadow-lg",
                    "bg-white border border-gray-200 text-gray-700",
                    "right-0 mt-2",
                    showInfo ? "block" : "hidden", // Mobile: state-based
                    "md:group-hover:block", // Desktop: hover-based
                  ].join(" ")}
                >
                  Les cœurs, Gems et examens sont{" "}
                  <b>distincts pour chaque matière</b>.
                </div>
              </div>
            </div>
          )}

          <p className="text-gray-600 mb-6">Pour les élèves motivés</p>
          <ul className="space-y-3 mb-8">
            {features.map((f, i) => (
              <li key={i} className="flex items-start">
                <span className="mr-2 mt-1">
                  {f.included ? (
                    <Check className="h-5 w-5 text-green-500" />
                  ) : (
                    <X className="h-5 w-5 text-red-400" />
                  )}
                </span>
                <div className="flex items-center">
                  <span className="mr-2">{f.icon}</span>
                  <span
                    className={f.included ? "text-gray-700" : "text-gray-400"}
                  >
                    {f.text}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          <button
            onClick={handleSeeLandingClick}
            disabled={disabled}
            className={`w-full py-3 text-white rounded-full font-bold ${
              PLAN_DEFS[planKey].color.cta
            } ${
              disabled ? "opacity-60 cursor-not-allowed" : ""
            } transform active:scale-95`}
          >
            {disabled ? "Choisis au moins 1 matière" : "Choisir cet abonnement"}
          </button>
        </div>

        {/* Floating gems (decorative animation) */}
        <motion.div
          animate={{ y: [0, -10, 0], x: [0, 5, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
          className="absolute top-20 -right-3 text-2xl"
        >
          💎
        </motion.div>
        <motion.div
          animate={{ y: [0, -8, 0], x: [0, -3, 0], rotate: [0, -5, 0] }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            repeatType: "reverse",
            delay: 0.5,
          }}
          className="absolute bottom-20 -left-2 text-xl"
        >
          💎
        </motion.div>
      </motion.div>
    );
  };

  return (
    <div
      id="pricing"
      className="py-20 px-6 bg-gradient-to-b from-blue-50 to-white"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
          <span className="text-blue-600">💎</span> Packs Edulysa & Tarifs
        </h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-8">
          Choisis tes matières et ta durée de paiement. Les remises s'appliquent
          automatiquement sur tous les abonnements payants.
        </p>

        {/* Builder (outside packs) */}
        <div className="mb-6 flex flex-col items-center gap-4">
          {/* Subjects: chips (add-ons) */}
          <div className="w-full max-w-3xl">
            <div className="text-xs font-semibold text-gray-700 mb-2">
              Matières
            </div>
            <div className="flex flex-wrap gap-2">
              {SUBJECTS.map((s) => (
                <button
                  key={s.key}
                  onClick={() => toggleSubject(s.key)}
                  className={`px-3 py-1.5 rounded-full border transform transition ${
                    selectedSubjects.includes(s.key)
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {s.emoji} {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Duration: segmented control (single choice, not add-ons) */}
          <div className="w-full max-w-3xl">
            <div className="text-xs font-semibold text-gray-700 mb-2">
              Abonnement sur {cycle.months} mois
            </div>
            <div
              role="tablist"
              aria-label="Choisir la durée"
              className="inline-grid grid-cols-4 rounded-xl border border-gray-300 overflow-hidden bg-white"
            >
              {CYCLE_OPTIONS.map((c) => {
                const selected = cycle.months === c.months;
                return (
                  <button
                    key={c.months}
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setCycle(c)}
                    className={`px-4 py-2 text-sm font-semibold transition outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                      selected
                        ? "bg-blue-600 text-white"
                        : "bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {c.label}
                    <span
                      className={`text-xs font-bold ${
                        selected ? "text-blue-100" : "text-green-600"
                      }`}
                    >
                      {c.discountPct > 0 ? `  (-${c.discountPct}%)` : ""}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial={false}
          animate="visible"
        >
          <FreeCard />
          <PaidPlanCard planKey="explorateur" />
          <PaidPlanCard planKey="legendaire" />
        </motion.div>

        <div className="mt-8 text-center">
          <p className="text-gray-600 text-sm">
            Réductions automatiques selon le nombre de matières et la durée
            choisie.
          </p>
        </div>
      </div>
    </div>
  );
}
