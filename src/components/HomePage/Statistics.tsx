"use client";

import { Clock, HandHeart, Heart, Users, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

type Stat = {
  label: string;
  value: string;
  note: string;
  color: string;
  icon: LucideIcon;
};

const stats: Stat[] = [
  {
    label: "Registered Donors",
    value: "14,820",
    note: "Verified across 64 districts",
    color: "#C6283D",
    icon: Users,
  },
  {
    label: "Successful Donations",
    value: "9,340",
    note: "Completed hospital handoffs",
    color: "#23865B",
    icon: HandHeart,
  },
  {
    label: "Active Requests",
    value: "128",
    note: "Currently seeking donors",
    color: "#E2A233",
    icon: Clock,
  },
  {
    label: "Lives Impacted",
    value: "28,020",
    note: "Patients & families supported",
    color: "#C6283D",
    icon: Heart,
  },
];

export default function Statistics() {
  return (
    <section aria-label="BloodLink impact statistics" className="w-full bg-card py-10">
      <motion.div
        className="mx-auto w-full px-5"
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="w-full px-5">
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {stats.map((stat) => (
              <li
                key={stat.label}
                className="flex min-h-[125px] flex-col rounded-[10px] border border-line bg-paper p-5"
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs leading-5 text-subtle">{stat.label}</p>
                  <stat.icon
                    className="h-4 w-4 shrink-0"
                    style={{ color: stat.color }}
                    aria-hidden="true"
                  />
                </div>

                <p className="text-[32px] leading-10 font-bold text-ink">
                  {stat.value}
                </p>

                <p className="mt-1 text-xs leading-4 tracking-[0.01em] text-subtle">
                  {stat.note}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}