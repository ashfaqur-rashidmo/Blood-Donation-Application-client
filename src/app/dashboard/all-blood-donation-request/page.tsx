import { requireAuth } from "@/lib/session";
import DonationRequestsTable from "@/components/Dashboard/DonationRequestsTable";

const AllBloodDonationRequestPage = async () => {
  const session = await requireAuth();

  return (
    <section>
      <h1 className="text-2xl leading-8 font-bold text-ink">
        All Blood Donation Requests
      </h1>
      <p className="mt-1 mb-6 text-sm leading-5 text-subtle">
        Every request in the network, with the same actions a donor has.
      </p>
      <DonationRequestsTable userId={session.user.id} all />
    </section>
  );
};

export default AllBloodDonationRequestPage;
