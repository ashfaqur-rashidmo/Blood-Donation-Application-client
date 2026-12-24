import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";

export type BloodRequest = {
  id: string;
  name: string;
  bloodGroup: string;
  hospital: string;
  location: string;
  date: string;
  status: string;
};

// Static placeholder data. Replace with server-provided requests later.
const requests: BloodRequest[] = [
  {
    id: "req-1",
    name: "Amina Begum",
    bloodGroup: "O+",
    hospital: "Dhaka Medical College Hospital",
    location: "Dhanmondi, Dhaka",
    date: "Dec 18, 2026",
    status: "Pending",
  },
  {
    id: "req-2",
    name: "Mahmudul Hasan",
    bloodGroup: "AB-",
    hospital: "Chattogram Medical College",
    location: "Panchlaish, Chattogram",
    date: "Dec 19, 2026",
    status: "Pending",
  },
  {
    id: "req-3",
    name: "Farhana Yasmin",
    bloodGroup: "B+",
    hospital: "Sylhet MAG Osmani Medical",
    location: "Zindabazar, Sylhet",
    date: "Dec 20, 2026",
    status: "Pending",
  },
];

function RequestCard({ request }: { request: BloodRequest }) {
  return (
    <li className="flex flex-col rounded-[10px] border border-line bg-paper p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg leading-6 font-semibold text-ink">
          {request.name}
        </h3>
        <span className="shrink-0 rounded-full bg-[#FFEDEC] px-2 py-1 text-[11px] leading-4 font-semibold text-brand">
          {request.bloodGroup}
        </span>
      </div>

      <p className="mt-1 text-[13px] leading-5 text-subtle">{request.hospital}</p>

      <div className="mt-3 space-y-1 text-[13px] leading-5 text-subtle">
        <p className="flex items-center gap-2">
          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {request.location}
        </p>
        <p className="flex items-center gap-2">
          <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {request.date}
        </p>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-line pt-2">
        <span className="rounded-full bg-[#FDF3E1] px-2.5 py-[3px] text-xs leading-3 font-medium text-[#A66A0B]">
          {request.status}
        </span>
        <Link
          href="/donation-requests"
          className="inline-flex h-7 items-center rounded-lg bg-brand px-4 text-[13px] font-semibold text-white transition-colors outline-none hover:bg-brand-dark focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-px active:bg-brand-dark"
        >
          View Details
        </Link>
      </div>
    </li>
  );
}

export default function UrgentRequests() {
  return (
    <section
      aria-labelledby="urgent-blood-requests"
      className="w-full bg-card py-16"
    >
      <div className="mx-auto w-full px-5">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <div>
            <h2
              id="urgent-blood-requests"
              className="text-[26px] leading-[34px] font-bold text-ink sm:text-[32px] sm:leading-[42px]"
            >
              Urgent Blood Requests
            </h2>
            <p className="mt-1 text-sm leading-5 text-subtle">
              Pending requests verified by families and hospital coordinators.
            </p>
          </div>
          <Link
            href="/donation-requests"
            className="inline-flex h-[38px] shrink-0 items-center gap-2 rounded-lg border border-line bg-card px-4 text-[13px] font-semibold text-ink transition-colors outline-none hover:bg-paper focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-px active:bg-line"
          >
            View All Requests
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {requests.map((request) => (
            <RequestCard key={request.id} request={request} />
          ))}
        </ul>
      </div>
    </section>
  );
}
