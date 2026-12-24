import { Home } from "lucide-react";
import type { Metadata } from "next";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import ThemeToggle from "@/components/theme-toggle";
import { requireAuth } from "@/lib/session";
import { normalizeRole, roleLabel } from "@/data/roles";

export const metadata: Metadata = {
  title: "Dashboard · BloodLink",
};

const DashboardLayout = async ({ children }: LayoutProps<"/dashboard">) => {
  // Real logged-in user from the Better Auth session (redirects to /login if none).
  const session = await requireAuth();

  const user = {
    name: session.user.name,
    email: session.user.email,
    role: normalizeRole(session.user.role),
    image: session.user.image,
  };

  return (
    <SidebarProvider>
      <AppSidebar user={user} />

      <main className="min-w-0 flex-1">
        {/* Dashboard top bar - no site navbar on dashboard pages */}
        <header className="flex h-[60px] items-center justify-between gap-3 border-b border-line bg-card px-4 lg:px-6">
          <SidebarTrigger />

          <div className="flex items-center gap-3">
            <a href="/"
               className="flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium text-ink hover:text-brand transition-colors focus:ring-2 focus:ring-brand/20 focus:rounded-md"
               aria-label="Go to home page">
              <Home className="h-4 w-4" />
              Home
            </a>

            <ThemeToggle />

            <div className="flex items-center gap-2">
              {user.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={user.image}
                  alt={user.name}
                  className="h-8 w-8 rounded-full object-cover"
                />
              ) : (
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-xs font-semibold text-white">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              )}
              <div className="hidden sm:block">
                <p className="text-sm leading-4 font-semibold text-ink">
                  {user.name}
                </p>
                <p className="mt-0.5 text-[11px] leading-3 text-subtle">
                  {roleLabel[user.role]}
                </p>
              </div>
            </div>
          </div>
        </header>

        <div className="p-4 lg:p-6">{children}</div>
      </main>
    </SidebarProvider>
  );
};

export default DashboardLayout;
