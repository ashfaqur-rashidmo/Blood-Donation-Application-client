export type Role = "donor" | "admin" | "volunteer";

export const roleLabel: Record<Role, string> = {
  donor: "Donor",
  admin: "Admin",
  volunteer: "Volunteer",
};

// Users created before the role field existed (or with a bad value) fall back to donor.
export function normalizeRole(value: unknown): Role {
  return value === "admin" || value === "volunteer" ? value : "donor";
}
