"use client";

import { Hospital, Search, UserPlus, type LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

type Step = {
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

const steps: Step[] = [
  {
    step: "Step 1",
    title: "Register as a donor",
    description:
      "Create your profile with blood group, district, and upazila so nearby hospitals can reach you.",
    icon: UserPlus,
  },
  {
    step: "Step 2",
    title: "Find or respond to a request",
    description:
      "Browse verified pending requests filtered by blood type and location, or post a new request.",
    icon: Search,
  },
  {
    step: "Step 3",
    title: "Coordinate safe donation",
    description:
      "Confirm your donation at the listed hospital and track completion from your donor dashboard.",
    icon: Hospital,
  },
];

const stepsVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const stepVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

export default function HowItWorks() {
  const reduceMotion = useReducedMotion();
  return (
    <section
      aria-labelledby="how-bloodlink-works"
      className="mx-auto w-full px-5 pt-16 pb-16"
    >
      <h2
        id="how-bloodlink-works"
        className="text-[26px] leading-[34px] font-bold text-ink sm:text-[32px] sm:leading-[42px]"
      >
        How BloodLink Works
      </h2>
      <p className="mt-2 text-[15px] leading-5 text-subtle">
        Three clear steps from donor registration to safe hospital
        coordination.
      </p>

      <motion.ol
        className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3"
        variants={stepsVariants}
        initial={reduceMotion ? false : "hidden"}
        whileInView={reduceMotion ? undefined : "visible"}
        viewport={{ once: true, amount: 0.2 }}
      >
        {steps.map((step) => (
          <motion.li
            key={step.step}
            variants={stepVariants}
            className="rounded-[10px] border border-line bg-card p-5"
            whileHover={reduceMotion ? undefined : { scale: 1.005 }}
            whileTap={reduceMotion ? undefined : { scale: 0.995 }}
          >
            <div className="flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFEDEC]">
                <step.icon
                  className="h-4 w-4 text-brand"
                  aria-hidden="true"
                />
              </span>
              <span className="text-xs leading-4 text-subtle">{step.step}</span>
            </div>

            <h3 className="mt-3 text-base leading-6 font-bold text-ink">
              {step.title}
            </h3>
            <p className="mt-1 text-[13px] leading-5 text-subtle">
              {step.description}
            </p>
          </motion.li>
        ))}
      </motion.ol>
    </section>
  );
}
