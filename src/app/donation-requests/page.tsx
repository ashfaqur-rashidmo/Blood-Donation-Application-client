import Link from "next/link";
import { API_URL } from "@/lib/Extra-Data";
import { formatDate, formatTime } from "@/lib/format";

type PublicRequest = {
  _id: string;
  recipientName: string;
  recipientDistrict: string;
  recipientUpazila: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
};

// Only pending requests are shown on the public page.
async function getPendingRequests(): Promise<PublicRequest[]> {
  try {
    const res = await fetch(`${API_URL}/donation-requests?status=pending&limit=12`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    const body = await res.json();
    return body.data ?? [];
  } catch {
    // API not running - show the empty state instead of crashing.
    return [];
  }
}

const DonationRequestsPage = async () => {
  const requests = await getPendingRequests();

  return (
    <section className="w-full py-16">
      <div className="mx-auto w-full max-w-[1180px] px-5">
        <h1 className="text-[26px] leading-8 font-bold text-ink sm:text-[32px] sm:leading-9">
          Blood Donation Requests
        </h1>
        <p className="mt-2 text-sm leading-5 text-subtle">
          Pending requests waiting for a donor. Open one to see the details.
        </p>

        {requests.length === 0 ? (
          <p className="mt-10 text-sm text-subtle">
            No pending donation requests right now.
          </p>
        ) : (
          <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {requests.map((request) => (
              <li
                key={request._id}
                className="flex flex-col rounded-xl border border-line bg-white p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-base leading-6 font-semibold text-ink">
                    {request.recipientName}
                  </h2>
                  <span className="inline-flex shrink-0 rounded-full bg-[#FFEDEC] px-2 py-1 text-xs font-semibold text-brand">
                    {request.bloodGroup}
                  </span>
                </div>

                <p className="mt-1 flex items-center gap-1.5 text-sm leading-5 text-subtle">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {request.recipientUpazila}, {request.recipientDistrict}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs leading-4 text-subtle">
                  <span className="flex items-center gap-1.5">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true">
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <path d="M8 2v4M16 2v4M3 10h18" />
                    </svg>
                    {formatDate(request.donationDate)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 3" />
                    </svg>
                    {formatTime(request.donationTime)}
                  </span>
                </div>

                <Link
                  href={`/donation-requests/${request._id}`}
                  className="mt-4 inline-flex h-9 items-center justify-center self-start rounded-md bg-brand px-4 text-[13px] font-semibold text-white transition-colors hover:bg-brand-dark"
                >
                  View Details
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default DonationRequestsPage;
