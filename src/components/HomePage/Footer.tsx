import Link from "next/link";

const linkColumns = [
  {
    title: "Navigation",
    links: [
      { label: "Home", href: "/" },
      { label: "Donation Requests", href: "/donation-requests" },
      { label: "Search Donors", href: "/donors" },
      { label: "Funding", href: "/funding" },
    ],
  },
  {
    title: "Useful Resources",
    links: [
      { label: "Donor Eligibility Guide", href: "/eligibility" },
      { label: "Donor Dashboard", href: "/dashboard" },
      { label: "Hospital Partnerships", href: "/partnerships" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="w-full border-t border-line bg-white">
      <div className="mx-auto w-full px-6 pt-12 pb-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-brand">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4 text-white"
                  aria-hidden="true"
                >
                  <path d="M12 2.7c3.4 3.8 6.3 7 6.3 10.4a6.3 6.3 0 0 1-12.6 0C5.7 9.7 8.6 6.5 12 2.7Z" />
                </svg>
              </span>
              <span className="text-base font-semibold text-ink">
                BloodLink
              </span>
            </Link>
            <p className="mt-3 text-sm leading-5 text-subtle">
              Every Drop Connects. Every Donor Matters. A humanitarian network
              linking voluntary donors with urgent hospital needs.
            </p>
          </div>

          {/* Link columns */}
          {linkColumns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold text-ink">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm leading-5 text-subtle transition-colors hover:text-brand"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Connect */}
          <div>
            <h3 className="text-sm font-semibold text-ink">Connect</h3>
            <div className="mt-4 flex gap-4">
              <a
                href="https://x.com"
                aria-label="BloodLink on X"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-ink transition-colors hover:border-brand hover:text-brand"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </a>
              <a
                href="https://bloodlink.org"
                aria-label="BloodLink website"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-ink transition-colors hover:border-brand hover:text-brand"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18" />
                  <path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18" />
                </svg>
              </a>
            </div>
            <p className="mt-4 text-sm leading-5 text-subtle">
              © 2026 BloodLink. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
