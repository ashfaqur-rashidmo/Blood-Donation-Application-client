import { Droplet, Users, Wallet, type LucideIcon } from "lucide-react";
import { getServerToken, requireAuth } from "@/lib/session";
import { normalizeRole } from "@/data/roles";
import DonationRequestsChart from "@/components/Dashboard/DonationRequestsChart";
import DonationRequestsTable from "@/components/Dashboard/DonationRequestsTable";

type Stats = {
  totalDonors: number;
  totalFunding: number;
  totalRequests: number;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function getStats(): Promise<Stats> {
  try {
    const token = await getServerToken();
    const res = await fetch(`${API_URL}/stats`, {
      cache: "no-store",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Failed to load stats");
    return (await res.json()) as Stats;
  } catch {
    // The API is not running (or failed) - show zeros instead of crashing the page.
    return { totalDonors: 0, totalFunding: 0, totalRequests: 0 };
  }
}

// Admin home: network-wide counters.
async function AdminHome() {
  const stats = await getStats();

  const cards: { title: string; value: string; icon: LucideIcon }[] = [
    { title: "Total Donors", value: stats.totalDonors.toLocaleString(), icon: Users },
    { title: "Total Funding", value: `৳ ${stats.totalFunding.toLocaleString()}`, icon: Wallet },
    { title: "Blood Donation Requests", value: stats.totalRequests.toLocaleString(), icon: Droplet },
  ];

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
        {cards.map(({ title, value, icon: Icon }, index) => (
          <div
            key={title}
            className={`rounded-[10px] border border-line bg-card p-5 motion-safe:animate-in motion-safe:fade-in-85 motion-safe:slide-in-from-bottom-1 motion-safe:[animation-duration:300ms] motion-safe:[animation-fill-mode:backwards] ${
              index === 1
                ? "motion-safe:[animation-delay:30ms]"
                : index === 2
                  ? "motion-safe:[animation-delay:60ms]"
                  : ""
            }`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFEDEC] text-brand">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <p className="mt-4 text-2xl leading-8 font-bold text-ink">{value}</p>
            <p className="mt-1 text-xs leading-4 text-subtle">{title}</p>
          </div>
        ))}
      </div>

      <DonationRequestsChart />
    </div>
  );
}

const DashBoardHomePage = async () => {
  const session = await requireAuth();
  const firstName = session.user.name.split(" ")[0];
  const role = normalizeRole(session.user.role);

  return (
    <div className="space-y-6">
      {/* Welcome - same for every role */}
      <div>
        <h1 className="text-2xl leading-8 font-bold text-ink">
          Welcome back, {firstName}
        </h1>
        <p className="mt-1 text-sm leading-5 text-subtle">
          {role === "admin" || role === "volunteer"
            ? "Here is an overview of the BloodLink network."
            : "Here is a summary of your donor activity."}
        </p>
      </div>

      {/* Admin and volunteer see the network statistics, donors do not. */}
      {(role === "admin" || role === "volunteer") && <AdminHome />}

      {/* Donor home: the 3 most recent requests (hidden when there are none). */}
      {role === "donor" && (
        <div>
          <h2 className="mb-3 text-sm leading-5 font-semibold text-ink">
            Recent Donation Requests
          </h2>
          <DonationRequestsTable userId={session.user.id} recent />
        </div>
      )}
    </div>
  );
};

export default DashBoardHomePage;
