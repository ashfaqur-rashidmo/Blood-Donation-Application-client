import MyDonationRequestsTable from "@/components/Dashboard/MyDonationRequestsTable";

const MyDonationRequestsPage = () => {
  return (
    <section>
      <h1 className="text-2xl leading-8 font-bold text-ink">My Donation Requests</h1>
      <p className="mt-1 mb-6 text-sm leading-5 text-subtle">
        Every request you created, with its current status.
      </p>
      <MyDonationRequestsTable />
    </section>
  );
};

export default MyDonationRequestsPage;
