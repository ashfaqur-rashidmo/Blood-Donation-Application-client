import type { ReactNode } from "react";

type Feature = {
  title: string;
  description: string;
  icon: ReactNode;
};

const features: Feature[] = [
  {
    title: "Easy donor discovery",
    description:
      "Match compatible blood groups in seconds without exposing private donor emails.",
    icon: (
      <>
        <circle cx="10" cy="7.5" r="4" />
        <path d="M3 20.5a7.5 7.5 0 0 1 11.2-6.5" />
        <circle cx="17.5" cy="17.5" r="3.2" />
        <path d="m22 22-2.2-2.2" />
      </>
    ),
  },
  {
    title: "Location-based searching",
    description:
      "Filter by exact district and upazila so donors can reach the hospital on time.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1.5v3" />
        <path d="M12 19.5v3" />
        <path d="M1.5 12h3" />
        <path d="M19.5 12h3" />
      </>
    ),
  },
  {
    title: "Transparent donation requests",
    description:
      "Every request displays clear status tracking from Pending to In Progress and Done.",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2.5" />
        <path d="M7 8.5h5" />
        <path d="M7 12h5" />
        <path d="M7 15.5h5" />
        <path d="m14.5 14 2 2 3.5-4" />
      </>
    ),
  },
  {
    title: "Community-driven support",
    description:
      "Coordinated by trained volunteers and backed by transparent community funding.",
    icon: (
      <>
        <path d="m11 17 2 2a2.5 2.5 0 0 0 3.5-3.5l-3-3" />
        <path d="m14 14 2.5-2.5a2.5 2.5 0 0 0-3.5-3.5L11 9" />
        <path d="m3 12 4-4a2.8 2.8 0 0 1 4 4l-1 1" />
        <path d="m7 12 3.5 3.5a2.5 2.5 0 0 0 3.5 0" />
        <path d="m19 12-2 2" />
        <path d="M3 12v3a4 4 0 0 0 4 4h2" />
        <path d="M19 12v3a4 4 0 0 1-4 4h-2" />
      </>
    ),
  },
];

export default function Features() {
  return (
    <section aria-labelledby="why-bloodlink" className="w-full py-16">
      <div className="mx-auto w-full px-5">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_57%] lg:gap-[30px]">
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

          {/* Cards */}
          <div className="grid grid-cols-1 gap-x-5 gap-y-[22px] sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-[10px] border border-line bg-white px-[22px] pt-6 pb-5"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C6283D"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6"
                  aria-hidden="true"
                >
                  {feature.icon}
                </svg>

                <h3 className="mt-1.5 text-[15px] leading-6 font-semibold text-ink">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-5 text-subtle">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
