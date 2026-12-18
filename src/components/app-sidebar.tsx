"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Droplet,
  FilePlus2,
  Files,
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
import { currentUser, roleLabel, type Role } from "@/data/current-user";

type NavLink = {
  label: string;
  href: string;
  icon: LucideIcon;
  roles: Role[]; // who is allowed to see this link
};

// One place to control which link belongs to which role.
const navLinks: NavLink[] = [
  // Donor dashboard
  { label: "My Requests", href: "/dashboard/my-donation-requests", icon: Files, roles: ["donor"] },
  { label: "Create Request", href: "/dashboard/create-donation-request", icon: FilePlus2, roles: ["donor"] },
  { label: "Profile", href: "/dashboard/profile", icon: User, roles: ["donor"] },

  // Admin dashboard
  { label: "All Users", href: "/dashboard/all-users", icon: Users, roles: ["admin"] },
  { label: "All Requests", href: "/dashboard/all-blood-donation-request", icon: Droplet, roles: ["admin", "volunteer"] },
];

export function AppSidebar() {
  const pathname = usePathname();

  // Keep only the links allowed for the current user's role.
  const visibleLinks = navLinks.filter((link) =>
    link.roles.includes(currentUser.role),
  );

  // If there is no profile image, show the first letter of the name.
  const firstLetter = currentUser.name.charAt(0).toUpperCase();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-3 px-2 py-3">
          {currentUser.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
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
            <p className="truncate text-sm font-semibold">{currentUser.name}</p>
            <p className="truncate text-xs text-subtle">
              {roleLabel[currentUser.role]}
            </p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>
            {roleLabel[currentUser.role]} Dashboard
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {visibleLinks.map((link) => {
                const Icon = link.icon;
                const active =
                  pathname === link.href ||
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

      <SidebarFooter />
    </Sidebar>
  );
}
