"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { districts } from "@/data/bd-locations";
import { roleLabel, type Role } from "@/data/roles";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const labelClass = "block text-[13px] leading-4 font-medium text-ink";

const fieldClass =
  "mt-1 h-10 w-full rounded-md border border-line bg-paper px-3 text-sm text-ink placeholder:text-subtle focus:border-brand focus:outline-none disabled:cursor-not-allowed disabled:text-subtle";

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

type ProfileUser = {
  name: string;
  email: string;
  image?: string | null;
  role: Role;
  bloodGroup?: string | null;
  district?: string | null;
  upazila?: string | null;
};

export default function ProfileForm({ user }: { user: ProfileUser }) {
  const router = useRouter();
  const fileInput = useRef<HTMLInputElement>(null);

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const [form, setForm] = useState({
    name: user.name,
    bloodGroup: user.bloodGroup ?? "",
    district: user.district ?? "",
    upazila: user.upazila ?? "",
  });

  const avatar = avatarPreview ?? user.image ?? null;
  const firstLetter = user.name.charAt(0).toUpperCase();

  function startEditing() {
    // Reset the form to the saved values before editing.
    setForm({
      name: user.name,
      bloodGroup: user.bloodGroup ?? "",
      district: user.district ?? "",
      upazila: user.upazila ?? "",
    });
    setMessage(null);
    setEditing(true);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const body = await res.json().catch(() => ({}));

      if (!res.ok) throw new Error(body.message || "Could not update the profile");

      setEditing(false);
      setMessage({ type: "success", text: "Profile updated successfully." });
      router.refresh(); // refresh the session data (sidebar name too)
    } catch (err) {
      setMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Something went wrong",
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-[820px] rounded-xl border border-line bg-white p-6 sm:p-8"
    >
      {/* Header with the Edit / Save button */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <h2 className="text-[15px] leading-6 font-semibold text-ink">
            Profile information
          </h2>
          <span className="inline-flex items-center rounded-full bg-[#FFEDEC] px-2 py-0.5 text-[11px] leading-4 font-semibold text-brand">
            {roleLabel[user.role]}
          </span>
        </div>

        {editing ? (
          <button
            type="submit"
            disabled={saving}
            className="inline-flex h-9 items-center rounded-md bg-brand px-4 text-[13px] font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save changes"}
          </button>
        ) : (
          <button
            type="button"
            onClick={startEditing}
            className="inline-flex h-9 items-center gap-2 rounded-md border border-line bg-white px-4 text-[13px] font-medium text-ink transition-colors hover:bg-paper"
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
              <path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
            </svg>
            Edit
          </button>
        )}
      </div>

      <div className="my-6 border-t border-line" />

      {/* Avatar */}
      <div className="flex items-center gap-4">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand text-lg font-semibold text-white">
          {avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={avatar} alt={user.name} className="h-full w-full object-cover" />
          ) : (
            firstLetter
          )}
        </span>

        <div>
          <p className="text-[13px] leading-4 font-medium text-ink">
            Profile Avatar
          </p>
          {editing ? (
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <input
                ref={fileInput}
                type="file"
                accept="image/jpeg,image/png"
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  // TODO: upload to ImageBB and save the URL with the profile.
                  if (file) setAvatarPreview(URL.createObjectURL(file));
                }}
              />
              <button
                type="button"
                onClick={() => fileInput.current?.click()}
                className="inline-flex h-7 items-center gap-1.5 rounded-md border border-line bg-white px-2.5 text-[11px] font-medium text-ink transition-colors hover:bg-paper"
              >
                Upload Photo
              </button>
              <span className="text-[11px] leading-4 text-subtle">
                JPG or PNG, max 2 MB
              </span>
            </div>
          ) : (
            <p className="mt-1 text-[11px] leading-4 text-subtle">
              {user.email}
            </p>
          )}
        </div>
      </div>

      <div className="my-6 border-t border-line" />

      {/* Fields */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className={labelClass}>
          Full name
          <input
            type="text"
            value={form.name}
            disabled={!editing}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, name: event.target.value }))
            }
            className={fieldClass}
          />
        </label>

        <label className={labelClass}>
          Email address
          {/* Email can never be changed, even while editing. */}
          <input
            type="email"
            value={user.email}
            disabled
            readOnly
            className={fieldClass}
          />
        </label>

        <label className={labelClass}>
          Blood Group
          <span className="relative block">
            <select
              value={form.bloodGroup}
              disabled={!editing}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, bloodGroup: event.target.value }))
              }
              className={`${fieldClass} appearance-none pr-9`}
            >
              <option value="" disabled>
                {editing ? "Select blood group" : "Not set"}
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
              value={form.district}
              disabled={!editing}
              onChange={(event) =>
                setForm((prev) => ({
                  ...prev,
                  district: event.target.value,
                  upazila: "",
                }))
              }
              className={`${fieldClass} appearance-none pr-9`}
            >
              <option value="" disabled>
                {editing ? "Select district" : "Not set"}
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
              value={form.upazila}
              disabled={!editing || !form.district}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, upazila: event.target.value }))
              }
              className={`${fieldClass} appearance-none pr-9`}
            >
              <option value="" disabled>
                {editing ? "Select upazila" : "Not set"}
              </option>
              {(districts[form.district] ?? []).map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
            {chevron}
          </span>
        </label>
      </div>

      {message && (
        <p
          role={message.type === "error" ? "alert" : "status"}
          className={`mt-5 text-sm ${message.type === "error" ? "text-brand" : "text-[#23865B]"}`}
        >
          {message.text}
        </p>
      )}
    </form>
  );
}
