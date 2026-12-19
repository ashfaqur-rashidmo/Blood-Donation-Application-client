"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

const inputClass =
  "h-10 w-full rounded-md border border-line bg-white pl-9 pr-9 text-sm text-ink placeholder:text-subtle focus:border-brand focus:outline-none";

const iconClass =
  "pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-subtle";

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");
    const rememberMe = formData.get("remember") === "on";

    if (!email || !password) {
      toast.error("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await authClient.signIn.email({
        email,
        password,
        rememberMe,
        callbackURL: "/dashboard",
      });

      if (error) {
        toast.error(error.message || "Login failed.");
        return;
      }

      toast.success("Welcome back!");
      router.push("/dashboard");
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="flex-1">
      <div className="mx-auto grid w-full max-w-[1180px] items-stretch gap-12 px-5 py-12 lg:grid-cols-[minmax(0,42%)_minmax(0,1fr)] lg:gap-10 lg:py-16">
        {/* Visual side */}
        <div className="flex flex-col justify-between gap-12">
          <div className="flex flex-1 flex-col justify-center">
            <div className="relative aspect-[315/192] w-full overflow-hidden rounded-xl">
              <Image
                src="/hero-donation.jpg"
                alt="Donors and hospital staff coordinating a blood donation"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
            </div>

            <h1 className="mt-6 max-w-[420px] text-xl leading-7 font-bold text-ink">
              Every Drop Connects. Every Donor Matters.
            </h1>
            <p className="mt-2 max-w-[420px] text-[13px] leading-5 text-subtle">
              Sign in to manage your donation requests, respond to urgent
              hospital needs, and keep your availability up to date.
            </p>
          </div>

          <p className="text-[11px] leading-4 text-subtle">
            Trusted by donors and hospital coordinators nationwide.
          </p>
        </div>

        {/* Form side */}
        <div className="flex items-center">
          <div className="mx-auto w-full max-w-[400px]">
            <h2 className="text-[30px] leading-9 font-bold text-ink">
              Welcome back
            </h2>
            <p className="mt-1 text-[13px] leading-5 text-subtle">
              Enter your credentials to access your BloodLink dashboard.
            </p>

            <form
              className="mt-6"
              onSubmit={handleSubmit}
            >
              <label className="block text-xs leading-4 font-semibold text-ink">
                Email address
                <span className="relative mt-2 block">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={iconClass}
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                  <input
                    type="email"
                    name="email"
                    placeholder="nusrat.jahan@bloodlink.org"
                    className={inputClass}
                  />
                </span>
              </label>

              <label className="mt-4 block text-xs leading-4 font-semibold text-ink">
                Password
                <span className="relative mt-2 block">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={iconClass}
                    aria-hidden="true"
                  >
                    <rect x="4" y="11" width="16" height="10" rx="2" />
                    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                  </svg>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    className={inputClass}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-subtle hover:text-ink"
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
                      {showPassword ? (
                        <>
                          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                          <circle cx="12" cy="12" r="3" />
                        </>
                      ) : (
                        <>
                          <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19" />
                          <path d="M6.61 6.61A18.15 18.15 0 0 0 2 12s3.5 7 10 7a9.12 9.12 0 0 0 4.24-1" />
                          <path d="M10.58 10.58a2 2 0 0 0 2.83 2.83" />
                          <path d="m2 2 20 20" />
                        </>
                      )}
                    </svg>
                  </button>
                </span>
              </label>

              <div className="mt-4 flex items-center justify-between">
                <label className="flex items-center gap-2 text-xs text-ink">
                  <input
                    type="checkbox"
                    name="remember"
                    className="h-3.5 w-3.5 rounded border-line accent-brand"
                  />
                  Remember me
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs font-semibold text-brand hover:text-brand-dark"
                >
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-4 h-10 w-full rounded-md bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>

            <p className="mt-5 text-center text-xs text-subtle">
              New to BloodLink?{" "}
              <Link
                href="/register"
                className="font-semibold text-brand hover:text-brand-dark"
              >
                Register as a donor
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
