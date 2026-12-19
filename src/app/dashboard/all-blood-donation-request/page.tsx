import { requireAuth } from "@/lib/session";
import { normalizeRole } from "@/data/roles";
import DonationRequestsTable from "@/components/Dashboard/DonationRequestsTable";

const AllBloodDonationRequestPage = async () => {
  const session = await requireAuth();
  const role = normalizeRole(session.user.role);

  // Volunteers can only update the donation status - no edit or delete.
  const canManage = role !== "volunteer";

  return (
    <section>
      <h1 className="text-2xl leading-8 font-bold text-ink">
        All Blood Donation Requests
      </h1>
      <p className="mt-1 mb-6 text-sm leading-5 text-subtle">
        {canManage
          ? "Every request in the network, with the same actions a donor has."
          : "Every request in the network. As a volunteer you can update the donation status."}
      </p>
      <DonationRequestsTable
        userId={session.user.id}
        all
        canManage={canManage}
      />
    </section>
  );
};

export default AllBloodDonationRequestPage;
