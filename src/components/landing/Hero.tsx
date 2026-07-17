"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <div className="max-w-4xl mx-auto text-center mt-16 px-6">
      {/* QuickHire logo text */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="flex justify-center items-center gap-2 mb-6"
      >
        <span className="font-['system-ui','-apple-system',sans-serif] font-bold text-7xl tracking-[-2px] text-emerald-600">
          QuickHire
        </span>
      </motion.div>

      {/* Main headline */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        className="text-5xl font-semibold tracking-tight mb-4"
      >
        Your next experience starts here
      </motion.h1>

      {/* Sub-headline */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.7 }}
        className="text-xl text-gray-600 mb-10 max-w-md mx-auto"
      >
        Create an account or sign in to see your personalized job recommendations.
      </motion.p>

      {/* CTA button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <Link
          href="/get-started"
          className="bg-[#86EFAC] hover:bg-[#6EE7B7] text-xl font-semibold px-12 py-5 rounded-3xl inline-flex items-center gap-3 shadow-md transition-all"
        >
          Get Started
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </Link>
      </motion.div>
    </div>
  );
}
