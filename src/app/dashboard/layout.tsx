import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { auth } from "@/lib/auth";
import { normalizeRole } from "@/data/roles";

export const metadata: Metadata = {
  title: "Dashboard · BloodLink",
};

const DashboardLayout = async ({ children }: LayoutProps<"/dashboard">) => {
  // Real logged-in user from the Better Auth session.
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const user = {
    name: session.user.name,
    email: session.user.email,
    role: normalizeRole(session.user.role),
    image: session.user.image,
  };

  return (
    <SidebarProvider>
      <AppSidebar user={user} />
      <main className="flex-1 p-4 lg:p-6">
        <SidebarTrigger />
        <div className="mt-4">{children}</div>
      </main>
    </SidebarProvider>
  );
};

export default DashboardLayout;
