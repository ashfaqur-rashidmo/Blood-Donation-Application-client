import type { Metadata } from "next";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { requireAuth } from "@/lib/session";
import { normalizeRole } from "@/data/roles";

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
      <main className="min-w-0 flex-1 p-4 lg:p-6">
        <SidebarTrigger />
        <div className="mt-4">{children}</div>
      </main>
    </SidebarProvider>
  );
};

export default DashboardLayout;
