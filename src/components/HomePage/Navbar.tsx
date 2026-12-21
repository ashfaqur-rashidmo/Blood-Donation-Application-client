"use client";

import Image from "next/image";
import Link from "next/link";
import { LayoutDashboard, LogOut, Menu, X } from "lucide-react";
import ThemeToggle from "@/components/theme-toggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/donation-requests", label: "Donation Requests" },
  { href: "/donors", label: "Search Donors" },
  // Funding is a private page, so the link only shows after login.
  { href: "/funding", label: "Funding", requiresAuth: true },
];

export type NavbarUser = {
  name: string;
  email: string;
  image?: string | null;
};

export default function Navbar({ user }: { user: NavbarUser | null }) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  async function handleLogout() {
    await authClient.signOut();
    toast.success("Logged out successfully");
    router.push("/login");
    router.refresh();
  }

  const firstLetter = user?.name.charAt(0).toUpperCase() ?? "";

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="w-full">
      <nav className="relative flex h-[60px] w-full items-center justify-between rounded-[10px] border border-line bg-card px-4 sm:px-5 lg:px-6">
        {/* Brand */}
        <Link
          href="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-2"
        >
          <Image
            src="/Logo.png"
            alt="BloodLink logo"
            width={34}
            height={34}
            className="h-[34px] w-[34px] rounded-[10px]"
          />
          <span className="text-base font-bold text-ink">BloodLink</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-6 lg:flex">
          {(user ? navLinks : navLinks.filter((link) => !link.requiresAuth)).map((link) => (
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
          <ThemeToggle />

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <button
                    type="button"
                    className="hidden items-center gap-2 rounded-[10px] border border-line bg-card py-1 pr-3 pl-1 transition-colors hover:bg-paper sm:inline-flex"
                  />
                }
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
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-44">
                <DropdownMenuItem onClick={() => router.push("/dashboard")}>
                  <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                  Dashboard
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden h-9 items-center rounded-[10px] border border-line bg-card px-3.5 text-sm font-semibold text-ink transition-colors hover:bg-paper sm:inline-flex"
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
            className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-line bg-card text-subtle transition-colors hover:bg-paper hover:text-ink lg:hidden"
          >
            {menuOpen ? (
              <X className="h-[18px] w-[18px]" aria-hidden="true" />
            ) : (
              <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="absolute inset-x-0 top-full z-50 mt-2 rounded-[10px] border border-line bg-card p-2 shadow-lg lg:hidden">
            <div className="flex flex-col">
              {(user ? navLinks : navLinks.filter((link) => !link.requiresAuth)).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? "bg-brand/5 text-brand"
                      : "text-subtle hover:bg-paper hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="mt-2 border-t border-line pt-2 sm:hidden">
              {user ? (
                <>
                <Link
                  href="/dashboard"
                  onClick={closeMenu}
                  className="flex h-9 items-center justify-center gap-2 rounded-[10px] border border-line bg-card text-sm font-semibold text-ink transition-colors hover:bg-paper"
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
                <button
                  type="button"
                  onClick={() => {
                    closeMenu();
                    handleLogout();
                  }}
                  className="mt-1 flex h-9 w-full items-center justify-center gap-2 rounded-[10px] text-sm font-semibold text-brand transition-colors hover:bg-paper"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  Log out
                </button>
                </>
              ) : (
                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="flex h-9 items-center justify-center rounded-[10px] border border-line bg-card text-sm font-semibold text-ink transition-colors hover:bg-paper"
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
