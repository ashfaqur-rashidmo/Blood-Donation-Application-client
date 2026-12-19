"use client";

import { useRef, useState } from "react";
import { districts } from "@/data/bd-locations";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { uploadAvatar } from "@/lib/upload-avatar";
import { toast } from "sonner";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const fieldClass =
  "mt-1 h-10 w-full rounded-md border border-line bg-paper px-3 text-sm text-ink placeholder:text-subtle focus:border-brand focus:outline-none";

const labelClass = "block text-[13px] leading-4 font-medium text-ink";

const chevron = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-subtle"
    aria-hidden="true"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const eye = (off: boolean) => (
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
    {off ? (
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
);

export default function RegisterForm() {
  const [avatar, setAvatar] = useState<string | null>(null);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [district, setDistrict] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const router = useRouter();

const [upazila, setUpazila] = useState("");
const [loading, setLoading] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  const onAvatarChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Show the picked image immediately, then upload it to ImageBB.
    setAvatar(URL.createObjectURL(file));
    setAvatarUrl(null);
    setUploading(true);

    try {
      const url = await uploadAvatar(file);
      setAvatarUrl(url);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not upload the image.",
      );
      setAvatar(null);
    } finally {
      setUploading(false);
    }
  };


  const handleRegister = async (event: React.FormEvent<HTMLFormElement>) => {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);

  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const bloodGroup = String(formData.get("bloodGroup") || "");
  const password = String(formData.get("password") || "");
  const confirmPassword = String(
    formData.get("confirm_password") || ""
  );

  if (!name || !email || !bloodGroup || !district || !upazila) {
    toast.error("Please complete all required fields.");
    return;
  }

  if (password.length < 8) {
    toast.error("Password must contain at least 8 characters.");
    return;
  }

  if (password !== confirmPassword) {
    toast.error("Passwords do not match.");
    return;
  }

  setLoading(true);

  try {
    // Step 1: the avatar is uploaded to ImageBB when the file is picked (avatarUrl).
    // Step 2: Register user with Better Auth.
    // SignUpPayload adds the profile fields on top of the default sign-up body.
    type SignUpPayload = Parameters<typeof authClient.signUp.email>[0] & {
      bloodGroup?: string;
      district?: string;
      upazila?: string;
    };

    const payload: SignUpPayload = {
      email,
      password,
      name,
      image: avatarUrl ?? undefined,
      callbackURL: "/dashboard",
      bloodGroup,
      district,
      upazila,
    };

    const { data, error } = await authClient.signUp.email(payload);

    if (error) {
      toast.error(error.message || "Registration failed.");
      return;
    }

    toast.success("Account created successfully!");

    router.push("/dashboard");
    router.refresh();
  } catch (error) {
    console.error("Registration error:", error);
    toast.error("Something went wrong. Please try again.");
  } finally {
    setLoading(false);
  }
};

  return (
    <section className="w-full bg-white py-16">
      <div className="mx-auto w-full max-w-[1180px] px-5">
        <div className="mx-auto w-full max-w-[720px]">
          <h1 className="text-[26px] leading-8 font-bold text-ink sm:text-[32px] sm:leading-9">
            Become a Verified Donor
          </h1>
          <p className="mt-2 text-sm leading-5 text-subtle">
            Complete your donor profile so patients and hospitals in your
            district can connect with you safely.
          </p>

          <form
            className="mt-8 rounded-xl border border-line bg-white p-6 sm:p-10"
            onSubmit={handleRegister}
          >
            {/* Avatar */}
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-line text-subtle">
                {avatar ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={avatar}
                    alt="Profile avatar preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21a8 8 0 0 1 16 0" />
                  </svg>
                )}
              </span>

              <div>
                <p className="text-[13px] leading-4 font-medium text-ink">
                  Profile Avatar
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <input
                    ref={fileInput}
                    type="file"
                    accept="image/jpeg,image/png"
                    className="hidden"
                    onChange={onAvatarChange}
                  />
                  <button
                    type="button"
                    onClick={() => fileInput.current?.click()}
                    className="inline-flex h-7 items-center gap-1.5 rounded-md border border-line bg-white px-2.5 text-[11px] font-medium text-ink transition-colors hover:bg-paper"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    >
                      <path d="M12 17V3" />
                      <path d="m6 9 6-6 6 6" />
                      <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
                    </svg>
                    {uploading ? "Uploading..." : "Upload Photo"}
                  </button>
                  <span className="text-[11px] leading-4 text-subtle">
                    JPG or PNG, max 2 MB
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-line" />

            {/* Fields */}
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <label className={labelClass}>
                Full name
                <input
                  type="text"
                  name="name"
                  placeholder="Nusrat Jahan"
                  className={fieldClass}
                />
              </label>

              <label className={labelClass}>
                Email address
                <input
                  type="email"
                  name="email"
                  placeholder="nusrat.jahan@bloodlink.org"
                  className={fieldClass}
                />
              </label>

              <label className={labelClass}>
                Blood Group
                <span className="relative block">
                  <select
                    name="bloodGroup"
                    defaultValue=""
                    className={`${fieldClass} appearance-none pr-9`}
                  >
                    <option value="" disabled>
                      Select blood group
                    </option>
                    {bloodGroups.map((group) => (
                      <option key={group} value={group}>
                        {group}
                      </option>
                    ))}
                  </select>
                  {chevron}
                </span>
              </label>

              <label className={labelClass}>
                District
                <span className="relative block">
                  <select
                    name="district"
                    value={district}
                    onChange={(event) => setDistrict(event.target.value)}
                    className={`${fieldClass} appearance-none pr-9`}
                  >
                    <option value="" disabled>
                      Select district
                    </option>
                    {Object.keys(districts).map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                  {chevron}
                </span>
              </label>

              <label className={`${labelClass} sm:col-span-2`}>
                Upazila
                <span className="relative block">
                 <select
  name="upazila"
  value={upazila}
  onChange={(event) => setUpazila(event.target.value)}
  disabled={!district}
  className={`${fieldClass} appearance-none pr-9 disabled:cursor-not-allowed disabled:opacity-60`}
>
                    <option value="" disabled>
                      Select upazila
                    </option>
                    {(districts[district] ?? []).map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                  {chevron}
                </span>
              </label>

              <label className={labelClass}>
                Password
                <span className="relative block">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Minimum 8 characters"
                    className={`${fieldClass} pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-subtle hover:text-ink"
                  >
                    {eye(!showPassword)}
                  </button>
                </span>
              </label>

              <label className={labelClass}>
                Confirm password
                <span className="relative block">
                  <input
                    type={showConfirm ? "text" : "password"}
                    name="confirm_password"
                    placeholder="Re-enter password"
                    className={`${fieldClass} pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((value) => !value)}
                    aria-label={
                      showConfirm
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-subtle hover:text-ink"
                  >
                    {eye(!showConfirm)}
                  </button>
                </span>
              </label>
            </div>

            {/* Submit */}
            <div className="mt-6 flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[11px] leading-4 text-subtle">
                Your email is kept private and never shown in public donor
                searches.
              </p>
             <button
  type="submit"
  disabled={loading}
  className="inline-flex h-9 shrink-0 items-center rounded-lg bg-brand px-5 text-[13px] font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
>
  {loading ? "Creating Account..." : "Create Donor Account"}
</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
