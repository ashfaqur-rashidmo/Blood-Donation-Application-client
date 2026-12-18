import { headers } from "next/headers";
import { auth } from "@/lib/auth";

const stats = [
  { label: "Total Donations", value: "12", note: "+2 this year" },
  { label: "Pending Requests", value: "3", note: "Awaiting your response" },
  { label: "Lives Impacted", value: "36", note: "Up to 3 per donation" },
];

const recentActivity = [
  {
    hospital: "Dhaka Medical College Hospital",
    date: "Dec 12, 2026",
    status: "Completed",
  },
  {
    hospital: "Square Hospital, Panthapath",
    date: "Nov 28, 2026",
    status: "Completed",
  },
  {
    hospital: "Bangabandhu Sheikh Mujib Medical University",
    date: "Nov 10, 2026",
    status: "Pending",
  },
];

const statusStyles: Record<string, string> = {
  Completed: "bg-[#E8F5EE] text-[#23865B]",
  Pending: "bg-[#FDF3E1] text-[#A66A0B]",
};

const DashBoardHomePage = async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  const firstName = session?.user.name.split(" ")[0] ?? "there";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl leading-8 font-bold text-ink">
          Welcome back, {firstName}
        </h1>
        <p className="mt-1 text-sm leading-5 text-subtle">
          Here is a summary of your donor activity.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-[10px] border border-line bg-white p-5"
          >
            <p className="text-2xl leading-8 font-bold text-ink">
              {stat.value}
            </p>
            <p className="mt-1 text-xs leading-4 text-ink">{stat.label}</p>
            <p className="mt-0.5 text-[11px] leading-4 text-subtle">
              {stat.note}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-[10px] border border-line bg-white">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="text-sm font-semibold text-ink">Recent Activity</h2>
          <span className="text-xs text-subtle">Last 3 donations</span>
        </div>
        <ul className="divide-y divide-line">
          {recentActivity.map((item) => (
            <li
              key={item.hospital}
              className="flex items-center justify-between gap-4 px-5 py-4"
            >
              <div className="min-w-0">
                <p className="truncate text-sm leading-5 font-medium text-ink">
                  {item.hospital}
                </p>
                <p className="mt-0.5 text-xs leading-4 text-subtle">
                  {item.date}
                </p>
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] leading-3 font-semibold ${statusStyles[item.status]}`}
              >
                {item.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default DashBoardHomePage;
