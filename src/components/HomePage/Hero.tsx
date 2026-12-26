"use client";

import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Shield } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

type Feature = {
  label: string;
  icon: React.ComponentType<{ className?: string; color?: string }>;
  color: string;
};

const features: Feature[] = [
  {
    label: "Hospital-verified requests",
    icon: ShieldCheck,
    color: "#23865B",
  },
  {
    label: "Private donor contact protection",
    icon: Shield,
    color: "#C6283D",
  },
];

const fadeUpVariants = {
  hidden: { opacity: 0.85, y: 6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" as const },
  },
};

const contentVariants = {
  hidden: {},
  visible: { transition: { delayChildren: 0.02, staggerChildren: 0.045 } },
};

export default function Hero() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="mx-auto w-full px-5 pt-8 pb-16 sm:pt-10 lg:pt-12 lg:pb-20">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_48.8%] lg:gap-5">
        {/* Copy - with fade-up animation */}
        <motion.div
          variants={contentVariants}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          className="flex flex-col gap-4"
        >
          <motion.p variants={fadeUpVariants} className="text-[11px] leading-4 font-bold tracking-[0.06em] text-brand uppercase">
            Community Blood Donation Network
          </motion.p>

          <motion.h1 variants={fadeUpVariants} className="mt-[14px] text-[31px] leading-[38px] font-bold text-ink min-[380px]:text-[36px] min-[380px]:leading-[42px] sm:text-[44px] sm:leading-[52px]">
            Your One Donation
            <br />
            Can Save a Life.
          </motion.h1>

          <motion.p variants={fadeUpVariants} className="mt-[14px] text-base leading-6 text-subtle">
            BloodLink connects verified voluntary blood donors with patients and
            hospitals facing urgent shortages across every district and upazila.
          </motion.p>

          <motion.div variants={fadeUpVariants} className="mt-[22px] flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Link
              href="/register"
              className="inline-flex h-[45px] items-center justify-center rounded-[10px] bg-brand px-[21px] text-sm font-semibold text-white transition-colors outline-none hover:bg-brand-dark focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-px active:bg-brand-dark"
            >
              Become a Donor
            </Link>
            <Link
              href="/donors"
              className="inline-flex h-[45px] items-center justify-center rounded-[10px] border border-line bg-card px-5 text-sm font-semibold text-ink transition-colors outline-none hover:bg-paper focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-px active:bg-line"
            >
              Find Blood Donors
            </Link>
          </motion.div>

          <motion.ul variants={fadeUpVariants} className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3 text-[13px] leading-5 text-subtle">
            {features.map((feature) => (
              <li key={feature.label} className="flex items-center gap-2.5">
                <span className="h-4 w-4 shrink-0" style={{ color: feature.color }}>
                  <feature.icon
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                </span>
                <span>{feature.label}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Visual */}
        <div className="relative mx-auto w-full max-w-[553px] lg:max-w-none">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#e9e5e0]">
            <Image
              src="/Hero.jpeg"
              alt="A donor giving blood while a nurse assists at a blood donation clinic"
              fill
              loading="eager"
              sizes="(min-width: 1024px) 48vw, (min-width: 640px) 553px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
