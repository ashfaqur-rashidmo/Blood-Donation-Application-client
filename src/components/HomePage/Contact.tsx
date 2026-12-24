import { Mail, MapPin, Phone, type LucideIcon } from "lucide-react";

type ContactItem = {
  icon: LucideIcon;
  text: string;
  href?: string;
};

const contactItems: ContactItem[] = [
  {
    icon: Mail,
    text: "support@bloodlink.org",
    href: "mailto:support@bloodlink.org",
  },
  {
    icon: Phone,
    text: "+880 1711-004820",
    href: "tel:+8801711004820",
  },
  {
    icon: MapPin,
    text: "House 24, Road 11, Dhanmondi, Dhaka 1209",
  },
];

export default function Contact() {
  return (
    <section
      aria-labelledby="contact-bloodlink"
      className="w-full bg-card py-16"
    >
      <div className="mx-auto w-full px-5">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_57%] lg:gap-5">
          {/* Copy + contact details */}
          <div>
            <h2
              id="contact-bloodlink"
              className="text-[26px] leading-[34px] font-bold text-ink sm:text-[32px] sm:leading-[42px]"
            >
              Contact BloodLink
            </h2>
            <p className="mt-3 max-w-[440px] text-sm leading-[21px] text-subtle">
              Questions about donor eligibility, hospital partnerships, or
              volunteer coordination? Reach our support desk.
            </p>

            <ul className="mt-8 space-y-3.5">
              {contactItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.text} className="flex items-center gap-3">
                    <Icon
                      className="h-4 w-4 shrink-0 text-brand"
                      aria-hidden="true"
                    />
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
                );
              })}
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
                  className="mt-1 h-10 w-full rounded-md border border-line bg-card px-3 text-sm text-ink placeholder:text-subtle focus:border-brand focus:outline-none focus:ring-3 focus:ring-brand/20"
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
                  className="mt-1 h-10 w-full rounded-md border border-line bg-card px-3 text-sm text-ink placeholder:text-subtle focus:border-brand focus:outline-none focus:ring-3 focus:ring-brand/20"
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
                className="mt-1 h-[88px] w-full rounded-md border border-line bg-card px-3 py-2 text-sm text-ink placeholder:text-subtle focus:border-brand focus:outline-none focus:ring-3 focus:ring-brand/20"
              />
            </label>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                className="inline-flex h-10 items-center rounded-lg bg-brand px-5 text-sm font-semibold text-white transition-colors outline-none hover:bg-brand-dark focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-px active:bg-brand-dark"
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
