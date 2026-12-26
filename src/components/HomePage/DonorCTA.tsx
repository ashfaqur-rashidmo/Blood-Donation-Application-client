"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const donorCTAVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function DonorCTA() {
  return (
    <section
      aria-labelledby="donor-cta"
      className="w-full pb-16"
    >
      <motion.div
        variants={donorCTAVariants}
        initial="hidden"
        animate="visible"
        className="w-full pb-16"
      >
        <div className="mx-auto w-full px-5">
          <div className="flex flex-col items-start gap-6 rounded-xl bg-brand px-[44px] py-10 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <div className="max-w-[610px]">
              <h2
                id="donor-cta"
                className="text-[32px] leading-[42px] font-bold text-white"
              >
                Every Drop Connects. Every Donor Matters.
              </h2>
              <p className="mt-2.5 text-[16px] leading-[26px] text-white">
                Join thousands of voluntary donors ready to respond when a
                neighbor needs blood most.
              </p>
            </div>
            <motion.div
              className="inline-flex h-11 shrink-0 items-center rounded-[10px] bg-card px-5 text-[14px] font-semibold text-ink transition-colors outline-none hover:bg-paper focus-visible:ring-3 focus-visible:ring-ink/50 active:translate-y-px active:bg-line"
            >
              <Link
                href="/register"
                className="inline-flex h-11 shrink-0 items-center justify-center rounded-[10x] bg-brand px-5 text-[14px] font-semibold text-white transition-colors outline-none hover:bg-brand-dark focus-visible:ring-3 focus-visible:ring-ink/50 active:translate-y-px active:bg-brand-dark"
              >
                Register as a Donor
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}