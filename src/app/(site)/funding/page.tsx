import { getServerToken, requireAuth } from "@/lib/session";
import { API_URL } from "@/lib/Extra-Data";
import { formatDate } from "@/lib/format";
import GiveFundButton from "@/components/Funding/GiveFundButton";

type Funding = {
  id: string;
  name: string;
  amount: number;
  currency: string;
  createdAt: string;
};

function formatAmount(amount: number, currency = "bdt") {
  const code = currency.toLowerCase();
  const symbol = code === "bdt" ? "৳" : code === "usd" ? "$" : `${currency.toUpperCase()} `;
  return `${symbol}${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

async function getFundings(): Promise<Funding[]> {
  try {
    const token = await getServerToken();
    const res = await fetch(`${API_URL}/fundings`, {
      cache: "no-store",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

const FundingPage = async () => {
  await requireAuth(); // private page
  const fundings = await getFundings();
  const total = fundings.reduce((sum, funding) => sum + funding.amount, 0);

  return (
    <section className="w-full py-16">
      <div className="mx-auto w-full max-w-[1180px] px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-[26px] leading-8 font-bold text-ink sm:text-[32px] sm:leading-9">
              Funding
            </h1>
            <p className="mt-2 text-sm leading-5 text-subtle">
              Every contribution that keeps BloodLink running.
            </p>
          </div>
          <GiveFundButton />
        </div>

        <div className="mt-8 overflow-x-auto rounded-lg border border-line bg-card">
          <table className="w-full min-w-[560px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line text-xs font-semibold text-ink">
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Funding Date</th>
              </tr>
            </thead>
            <tbody>
              {fundings.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-4 py-10 text-center text-sm text-subtle">
                    No funding yet. Be the first to support BloodLink.
                  </td>
                </tr>
              ) : (
                fundings.map((funding) => (
                  <tr key={funding.id} className="border-b border-line last:border-0">
                    <td className="px-4 py-3 text-sm text-ink">{funding.name}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-ink">
                      {formatAmount(funding.amount, funding.currency)}
                    </td>
                    <td className="px-4 py-3 text-sm text-subtle">
                      {formatDate(funding.createdAt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
            <tfoot>
              <tr className="border-t border-line">
                <td className="px-4 py-3 text-sm font-semibold text-ink">Total</td>
                <td className="px-4 py-3 text-sm font-bold text-brand">
                  {formatAmount(total)}
                </td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </section>
  );
};

export default FundingPage;
