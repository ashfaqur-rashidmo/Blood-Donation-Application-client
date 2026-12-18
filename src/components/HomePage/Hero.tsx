import Image from "next/image";
import Link from "next/link";

const features = [
  {
    label: "Hospital-verified requests",
    color: "#23865B",
    withCheck: true,
  },
  {
    label: "Private donor contact protection",
    color: "#C6283D",
    withCheck: false,
  },
];

export default function Hero() {
  return (
    <section className="mx-auto w-full px-5 pt-8 pb-16 sm:pt-10 lg:pt-12 lg:pb-20">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_48.8%] lg:gap-5">
        {/* Copy */}
        <div>
          <p className="text-[11px] leading-4 font-bold tracking-[0.06em] text-brand uppercase">
            Community Blood Donation Network
          </p>

          <h1 className="mt-[14px] text-[31px] leading-[38px] font-bold text-ink min-[380px]:text-[36px] min-[380px]:leading-[42px] sm:text-[44px] sm:leading-[52px]">
            Your One Donation
            <br />
            Can Save a Life.
          </h1>

          <p className="mt-[14px] text-base leading-6 text-subtle">
            BloodLink connects verified voluntary blood donors with patients and
            hospitals facing urgent shortages across every district and upazila.
          </p>

          <div className="mt-[22px] flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Link
              href="/register"
              className="inline-flex h-[45px] items-center justify-center rounded-[10px] bg-brand px-[21px] text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              Become a Donor
            </Link>
            <Link
              href="/donors"
              className="inline-flex h-[45px] items-center justify-center rounded-[10px] border border-line bg-white px-5 text-sm font-semibold text-ink transition-colors hover:bg-paper"
            >
              Find Blood Donors
            </Link>
          </div>

          <ul className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3 text-[13px] leading-5 text-subtle">
            {features.map((feature) => (
              <li key={feature.label} className="flex items-center gap-2.5">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={feature.color}
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                >
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  {feature.withCheck && <path d="m9 12 2 2 4-4" />}
                </svg>
                <span>{feature.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Visual */}
        <div className="relative mx-auto w-full max-w-[553px] lg:max-w-none">
          <div className="relative aspect-[553/356] w-full overflow-hidden rounded-2xl bg-[#e9e5e0]">
            <Image
              src="/hero-donation.jpg"
              alt="A donor giving blood while a nurse assists at a blood donation clinic"
              fill
              loading="eager"
              sizes="(min-width: 1024px) 556px, (min-width: 640px) 553px, 100vw"
              className="object-cover"
            />
          </div>

          {/* Donors badge */}
          <div className="absolute top-4 right-3 flex items-center gap-2 rounded-2xl bg-white px-3.5 py-2 shadow-[0_12px_28px_rgba(36,37,43,0.13)] sm:-right-3 sm:top-5">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#23865B]"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm leading-4 font-bold whitespace-nowrap text-ink">
                1,420 Donors
              </p>
              <p className="text-[13px] leading-4 whitespace-nowrap text-subtle">
                Active in Dhaka
              </p>
            </div>
          </div>

          {/* Urgent request badge */}
          <div className="absolute -bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-[0_12px_28px_rgba(36,37,43,0.13)] sm:left-5">
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFEDEC] text-xs font-bold text-brand"
              aria-hidden="true"
            >
              0–
            </span>
            <div>
              <p className="text-xs leading-4 font-semibold text-brand">
                Urgent Request
              </p>
              <p className="text-[13px] leading-5 font-semibold whitespace-nowrap text-ink">
                Dhaka Medical College
              </p>
              <p className="text-[13px] leading-4 whitespace-nowrap text-subtle">
                Needed today · 2:00 PM
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
