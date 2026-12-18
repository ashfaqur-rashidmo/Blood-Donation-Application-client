import type { Metadata } from "next";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";

export const metadata: Metadata = {
  title: "Dashboard · BloodLink",
};

const DashboardLayout = ({ children }: LayoutProps<"/dashboard">) => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex-1 p-4 lg:p-6">
        <SidebarTrigger />
        <div className="mt-4">{children}</div>
      </main>
    </SidebarProvider>
  );
};

export default DashboardLayout;
