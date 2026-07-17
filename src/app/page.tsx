"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function SplashPage() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const [redirecting, setRedirecting] = useState(false);

  // Simulate loading progress
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2; // speed of progress
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  // Redirect when progress reaches 100%
  useEffect(() => {
    if (progress === 100) {
      setRedirecting(true);
      const timeout = setTimeout(() => {
        router.push("/landing");
      }, 400); // small delay so user sees full bar
      return () => clearTimeout(timeout);
    }
  }, [progress, router]);

  return (
    <main className="h-screen bg-[#F5F3EB] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Hidden accessible heading */}
      <h1 className="sr-only">QuickHire – Find your future in seconds</h1>

      {/* Logo with 3D animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.2, rotateX: -60, rotateY: -35, y: 80 }}
        animate={{ opacity: 1, scale: 1, rotateX: 0, rotateY: 0, y: 0 }}
        transition={{
          duration: 1.8,
          ease: [0.175, 0.885, 0.32, 1.275],
          type: "spring",
          stiffness: 60,
          damping: 12,
        }}
        className="text-center"
      >
        <span
          className="font-['Space_Grotesk',sans-serif] font-bold text-[clamp(4rem,15vw,11rem)] tracking-[-0.06em] leading-[0.85] text-[#22C55E]"
          style={{
            textShadow:
              "0 25px 50px rgba(34,197,94,0.35), 0 10px 20px rgba(0,0,0,0.08), 0 4px 8px rgba(0,0,0,0.04)",
            filter: "drop-shadow(0 30px 60px rgba(34,197,94,0.25))",
          }}
        >
          QuickHire
        </span>
      </motion.div>

      {/* Tagline with fade-up animation */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.9 }}
        className="mt-2 pt-5 border-t-2 border-[#22C55E]/25 inline-block"
      >
        <p className="text-[clamp(1rem,2.2vw,1.6rem)] uppercase tracking-[0.12em] text-[#3d3d3d] max-[480px]:text-[0.85rem] max-[480px]:tracking-[0.06em]">
          Find your future in seconds
        </p>
      </motion.div>

      {/* Progress bar */}
      <div className="fixed bottom-0 left-0 w-full h-1 bg-[#22C55E]/10 z-50">
        <motion.div
          className="h-full bg-[#22C55E] rounded-r-sm"
          initial={{ width: "0%" }}
          animate={{ width: `${progress}%` }}
          transition={{ ease: "easeOut" }}
        />
      </div>

      {/* Skip button (accessibility) */}
      <button
        onClick={() => router.push("/landing")}
        className="absolute bottom-8 right-6 text-sm text-[#22C55E] underline opacity-70 hover:opacity-100 transition-opacity"
      >
        Skip
      </button>
    </main>
  );
}
