export type Role = "donor" | "admin" | "volunteer";

// Mock session until authentication is wired to the server.
// Replace with the logged-in user coming from the API / JWT.
export const currentUser: {
  name: string;
  email: string;
  role: Role;
  avatar?: string; // optional image URL
} = {
  name: "Nusrat Jahan",
  email: "nusrat.jahan@bloodlink.org",
  role: "donor",
  // avatar: "/avatars/nusrat.jpg",
};

export const roleLabel: Record<Role, string> = {
  donor: "Donor",
  admin: "Admin",
  volunteer: "Volunteer",
};
