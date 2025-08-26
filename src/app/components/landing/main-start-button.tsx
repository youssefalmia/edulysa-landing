"use client";

import { useRouter } from "next/navigation";

export default function MainStartButton({ onStart }: { onStart: () => void }) {
  const currentUser  = null;
  const router = useRouter();

  const shouldRedirectToHome =
    currentUser;

  return (
    <button
      id="start-button"
      onClick={() => (shouldRedirectToHome ? router.push("/home") : onStart())}
      className="w-full sm:w-auto flex-1 py-3 text-lg font-bold text-white bg-blue-500 rounded-full shadow-lg transition-transform transform active:scale-95 border-4 border-blue-600 hover:bg-blue-400 hover:shadow-xl"
    >
      {shouldRedirectToHome
        ? "🏠 Reprendre là où j'en étais"
        : "🎯 C'est parti !"}
    </button>
  );
}
