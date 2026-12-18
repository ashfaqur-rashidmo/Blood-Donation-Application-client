import type { ReactNode } from "react";

type ContactItem = {
  icon: ReactNode;
  text: string;
  href?: string;
};

const contactItems: ContactItem[] = [
  {
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    text: "support@bloodlink.org",
    href: "mailto:support@bloodlink.org",
  },
  {
    icon: (
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
    ),
    text: "+880 1711-004820",
    href: "tel:+8801711004820",
  },
  {
    icon: (
      <>
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
    text: "House 24, Road 11, Dhanmondi, Dhaka 1209",
  },
];

export default function Contact() {
  return (
    <section
      aria-labelledby="contact-bloodlink"
      className="w-full bg-white py-16"
    >
      <div className="mx-auto w-full px-5">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_57%] lg:gap-5">
          {/* Copy + contact details */}
          <div>
            <h2
              id="contact-bloodlink"
              className="text-2xl leading-8 font-bold text-ink"
            >
              Contact BloodLink
            </h2>
            <p className="mt-3 max-w-[440px] text-sm leading-[21px] text-subtle">
              Questions about donor eligibility, hospital partnerships, or
              volunteer coordination? Reach our support desk.
            </p>

            <ul className="mt-8 space-y-3.5">
              {contactItems.map((item) => (
                <li key={item.text} className="flex items-center gap-3">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#C6283D"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </svg>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-sm text-ink transition-colors hover:text-brand"
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span className="text-sm text-ink">{item.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          <form className="rounded-xl border border-line bg-paper p-6">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-[13px] leading-4 font-medium text-ink">
                <span className="text-[13px] leading-4 font-medium text-ink">
                  Your name
                </span>
                <input
                  type="text"
                  name="name"
                  placeholder="Rafiqul Islam"
                  className="mt-1 h-10 w-full rounded-md border border-line bg-white px-3 text-sm text-ink placeholder:text-subtle focus:border-brand focus:outline-none"
                />
              </label>
              <label className="block text-[13px] leading-4 font-medium text-ink">
                <span className="text-[13px] leading-4 font-medium text-ink">
                  Email address
                </span>
                <input
                  type="email"
                  name="email"
                  placeholder="rafiq@hospital.org"
                  className="mt-1 h-10 w-full rounded-md border border-line bg-white px-3 text-sm text-ink placeholder:text-subtle focus:border-brand focus:outline-none"
                />
              </label>
            </div>

            <label className="mt-4 block text-[13px] leading-4 font-medium text-ink">
              <span className="text-[13px] leading-4 font-medium text-ink">
                Message
              </span>
              <textarea
                name="message"
                placeholder="How can our team assist you?"
                className="mt-1 h-[88px] w-full rounded-md border border-line bg-white px-3 py-2 text-sm text-ink placeholder:text-subtle focus:border-brand focus:outline-none"
              />
            </label>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                className="inline-flex h-10 items-center rounded-lg bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
