"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  Droplet,
  LayoutDashboard,
  FilePlus2,
  Files,
  LogOut,
  User,
  Users,
  type LucideIcon,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { roleLabel, type Role } from "@/data/roles";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

export type SidebarUser = {
  name: string;
  email: string;
  role: Role;
  image?: string | null;
};

type NavLink = {
  label: string;
  href: string;
  icon: LucideIcon;
  roles: Role[]; // who is allowed to see this link
};

// One place to control which link belongs to which role.
const navLinks: NavLink[] = [
  // Everyone
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard, roles: ["donor", "admin", "volunteer"] },

  // Donor dashboard
  { label: "My Requests", href: "/dashboard/my-donation-requests", icon: Files, roles: ["donor"] },
  { label: "Create Request", href: "/dashboard/create-donation-request", icon: FilePlus2, roles: ["donor"] },
  { label: "Profile", href: "/dashboard/profile", icon: User, roles: ["donor", "admin", "volunteer"] },

  // Admin dashboard
  { label: "All Users", href: "/dashboard/all-users", icon: Users, roles: ["admin"] },
  { label: "All Requests", href: "/dashboard/all-blood-donation-request", icon: Droplet, roles: ["admin", "volunteer"] },
];

export function AppSidebar({ user }: { user: SidebarUser }) {
  const pathname = usePathname();
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  async function handleLogout() {
    setSigningOut(true);
    try {
      await authClient.signOut();
      toast.success("Logged out successfully");
      router.push("/login");
      router.refresh();
    } catch {
      toast.error("Could not log out. Please try again.");
    } finally {
      setSigningOut(false);
    }
  }

  // Keep only the links allowed for this user's role.
  const visibleLinks = navLinks.filter((link) => link.roles.includes(user.role));

  // If there is no profile image, show the first letter of the name.
  const firstLetter = user.name.charAt(0).toUpperCase();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-3 px-2 py-3">
          {user.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.image}
              alt={user.name}
              className="h-9 w-9 shrink-0 rounded-full object-cover"
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white"
            >
              {firstLetter}
            </span>
          )}

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{user.name}</p>
            <p className="truncate text-xs text-subtle">{roleLabel[user.role]}</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>
            {roleLabel[user.role]} Dashboard
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {visibleLinks.map((link) => {
                const Icon = link.icon;
                const active =
                  link.href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname === link.href ||
                      pathname.startsWith(`${link.href}/`);

                return (
                  <SidebarMenuItem key={link.href}>
                    <SidebarMenuButton
                      isActive={active}
                      render={<Link href={link.href} />}
                    >
                      <Icon />
                      <span>{link.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={handleLogout}
              disabled={signingOut}
              className="text-subtle hover:text-ink"
            >
              <LogOut />
              <span>{signingOut ? "Logging out..." : "Log out"}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
