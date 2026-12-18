import type { ReactNode } from "react";

type Stat = {
  label: string;
  value: string;
  note: string;
  color: string;
  icon: ReactNode;
};

const stats: Stat[] = [
  {
    label: "Registered Donors",
    value: "14,820",
    note: "Verified across 64 districts",
    color: "#C6283D",
    icon: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
  },
  {
    label: "Successful Donations",
    value: "9,340",
    note: "Completed hospital handoffs",
    color: "#23865B",
    icon: (
      <>
        <path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" />
        <path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
        <path d="m2 15 6 6" />
        <path d="M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z" />
      </>
    ),
  },
  {
    label: "Active Requests",
    value: "128",
    note: "Currently seeking donors",
    color: "#E2A233",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </>
    ),
  },
  {
    label: "Lives Impacted",
    value: "28,020",
    note: "Patients & families supported",
    color: "#C6283D",
    icon: (
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    ),
  },
];

export default function Statistics() {
  return (
    <section aria-label="BloodLink impact statistics" className="w-full bg-white py-10">
      <div className="mx-auto w-full px-5">
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {stats.map((stat) => (
            <li
              key={stat.label}
              className="flex h-[125px] flex-col rounded-[10px] border border-line bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs leading-5 text-subtle">{stat.label}</p>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={stat.color}
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                >
                  {stat.icon}
                </svg>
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
    </section>
  );
}
