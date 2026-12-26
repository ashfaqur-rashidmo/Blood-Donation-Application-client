"use client";

import { ClipboardCheck, Crosshair, Handshake, UserSearch, type LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const features: Feature[] = [
  {
    title: "Easy donor discovery",
    description:
      "Match compatible blood groups in seconds without exposing private donor emails.",
    icon: UserSearch,
  },
  {
    title: "Location-based searching",
    description:
      "Filter by exact district and upazila so donors can reach the hospital on time.",
    icon: Crosshair,
  },
  {
    title: "Transparent donation requests",
    description:
      "Every request displays clear status tracking from Pending to In Progress and Done.",
    icon: ClipboardCheck,
  },
  {
    title: "Community-driven support",
    description:
      "Coordinated by trained volunteers and backed by transparent community funding.",
    icon: Handshake,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" as const },
  },
};

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.055 } },
};

export default function Features() {
  const reduceMotion = useReducedMotion();
  return (
    <section aria-labelledby="why-bloodlink" className="w-full py-16">
      <div className="mx-auto w-full px-5">
        <div className="mx-auto w-full px-5">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_57%] lg:items-center lg:gap-[30px]">
            {/* Copy */}
            <div className="lg:pl-1.5">
              <h2
                id="why-bloodlink"
                className="text-[26px] leading-[34px] font-bold text-ink sm:text-[32px] sm:leading-[42px]"
              >
                Built for speed, trust, and human dignity.
              </h2>
              <p className="mt-3 text-[16px] leading-6 text-subtle">
                When a family faces an emergency, searching through social media
                posts wastes critical minutes. BloodLink brings structure and
                verification to every request.
              </p>
            </div>

            {/* Cards with staggered entrance */}
            <motion.div
              className="grid grid-cols-1 gap-x-5 gap-y-[22px] sm:grid-cols-2"
              variants={gridVariants}
              initial={reduceMotion ? false : "hidden"}
              whileInView={reduceMotion ? undefined : "visible"}
              viewport={{ once: true, amount: 0.15 }}
            >
              {features.map((feature) => (
                <motion.div
                  key={feature.title}
                  variants={cardVariants}
                  className="rounded-[10px] border border-line bg-card px-[22px] pt-6 pb-5"
                  whileHover={reduceMotion ? undefined : { scale: 1.02 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                >
                  <feature.icon
                    className="h-6 w-6 text-brand"
                    aria-hidden="true"
                  />

                  <h3 className="mt-1.5 text-[15px] leading-6 font-semibold text-ink">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-5 text-subtle">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
