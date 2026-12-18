import type { ReactNode } from "react";

type Step = {
  step: string;
  title: string;
  description: string;
  icon: ReactNode;
};

const steps: Step[] = [
  {
    step: "Step 1",
    title: "Register as a donor",
    description:
      "Create your profile with blood group, district, and upazila so nearby hospitals can reach you.",
    icon: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M19 8v6" />
        <path d="M22 11h-6" />
      </>
    ),
  },
  {
    step: "Step 2",
    title: "Find or respond to a request",
    description:
      "Browse verified pending requests filtered by blood type and location, or post a new request.",
    icon: (
      <>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
        <g transform="translate(6.4 5.6) scale(0.4)">
          <path
            strokeWidth={5}
            d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"
          />
        </g>
      </>
    ),
  },
  {
    step: "Step 3",
    title: "Coordinate safe donation",
    description:
      "Confirm your donation at the listed hospital and track completion from your donor dashboard.",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2.5" />
        <path d="M8 6v4" />
        <path d="M6 8h4" />
        <path d="M9 18h6" />
      </>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section
      aria-labelledby="how-bloodlink-works"
      className="mx-auto w-full px-5 pt-16 pb-16"
    >
      <h2
        id="how-bloodlink-works"
        className="text-3xl leading-9 font-bold text-ink"
      >
        How BloodLink Works
      </h2>
      <p className="mt-2 text-[15px] leading-5 text-subtle">
        Three clear steps from donor registration to safe hospital
        coordination.
      </p>

      <ol className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        {steps.map((step) => (
          <li
            key={step.step}
            className="rounded-[10px] border border-line bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFEDEC]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C6283D"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  {step.icon}
                </svg>
              </span>
              <span className="text-xs leading-4 text-subtle">{step.step}</span>
            </div>

            <h3 className="mt-3 text-base leading-6 font-bold text-ink">
              {step.title}
            </h3>
            <p className="mt-1 text-[13px] leading-5 text-subtle">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
