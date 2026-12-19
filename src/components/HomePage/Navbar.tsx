"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/donation-requests", label: "Donation Requests" },
  { href: "/donors", label: "Search Donors" },
  { href: "/funding", label: "Funding" },
];

export type NavbarUser = {
  name: string;
  email: string;
  image?: string | null;
};

export default function Navbar({ user }: { user: NavbarUser | null }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const firstLetter = user?.name.charAt(0).toUpperCase() ?? "";

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="w-full">
      <nav className="relative flex h-[60px] w-full items-center justify-between rounded-[10px] border border-[#f1efef] bg-white px-4 sm:px-5 lg:px-6">
        {/* Brand */}
        <Link
          href="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-2"
        >
          <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[10px] bg-brand">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.1}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-[18px] w-[18px] text-white"
              aria-hidden="true"
            >
              <path d="M12 21.3a6.4 6.4 0 0 0 6.4-6.4c0-1.9-.9-3.6-2.8-5.2-1.7-1.4-3-3.3-3.6-5.6-.6 2.3-2 4.2-3.6 5.6-1.9 1.6-2.8 3.3-2.8 5.2A6.4 6.4 0 0 0 12 21.3Z" />
              <path d="M9.4 15.2c.5 1.5 1.4 2.3 2.6 2.3s2.1-.8 2.6-2.3" />
            </svg>
          </span>
          <span className="text-base font-bold text-ink">BloodLink</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? "text-brand hover:text-brand-dark"
                  : "text-subtle hover:text-ink"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Toggle theme"
            className="hidden h-9 w-9 items-center justify-center rounded-[10px] border border-[#eceae9] bg-white text-subtle transition-colors hover:bg-[#faf9f6] hover:text-ink sm:flex"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-[18px] w-[18px]"
              aria-hidden="true"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
            </svg>
          </button>

          {user ? (
            <Link
              href="/dashboard"
              className="hidden items-center gap-2 rounded-[10px] border border-[#eceae9] bg-white py-1 pr-3 pl-1 transition-colors hover:bg-[#faf9f6] sm:inline-flex"
            >
              {user.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={user.image}
                  alt={user.name}
                  className="h-7 w-7 rounded-full object-cover"
                />
              ) : (
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-xs font-semibold text-white">
                  {firstLetter}
                </span>
              )}
              <span className="max-w-[140px] truncate text-sm font-semibold text-ink">
                {user.name}
              </span>
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden h-9 items-center rounded-[10px] border border-[#eceae9] bg-white px-3.5 text-sm font-semibold text-ink transition-colors hover:bg-[#faf9f6] sm:inline-flex"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="inline-flex h-9 items-center rounded-[10px] bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                Register
              </Link>
            </>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#eceae9] bg-white text-subtle transition-colors hover:bg-[#faf9f6] hover:text-ink lg:hidden"
          >
            {menuOpen ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                className="h-[18px] w-[18px]"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                className="h-[18px] w-[18px]"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="absolute inset-x-0 top-full z-50 mt-2 rounded-[10px] border border-[#eceae9] bg-white p-2 shadow-lg lg:hidden">
            <div className="flex flex-col">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? "bg-brand/5 text-brand"
                      : "text-subtle hover:bg-[#faf9f6] hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="mt-2 border-t border-[#f1efef] pt-2 sm:hidden">
              {user ? (
                <Link
                  href="/dashboard"
                  onClick={closeMenu}
                  className="flex h-9 items-center justify-center gap-2 rounded-[10px] border border-[#eceae9] bg-white text-sm font-semibold text-ink transition-colors hover:bg-[#faf9f6]"
                >
                  {user.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={user.image}
                      alt={user.name}
                      className="h-6 w-6 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-[11px] font-semibold text-white">
                      {firstLetter}
                    </span>
                  )}
                  {user.name}
                </Link>
              ) : (
                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="flex h-9 items-center justify-center rounded-[10px] border border-[#eceae9] bg-white text-sm font-semibold text-ink transition-colors hover:bg-[#faf9f6]"
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}
