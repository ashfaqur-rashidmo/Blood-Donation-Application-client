import PendingRequestsList from "@/components/DonationRequests/PendingRequestsList";

const DonationRequestsPage = () => {
  return (
    <section className="w-full py-12">
      <div className="mx-auto w-full max-w-[1180px] px-5">
        <h1 className="text-[26px] leading-8 font-bold text-ink sm:text-[32px] sm:leading-9">
          Pending Blood Donation Requests
        </h1>
        <p className="mt-1.5 text-sm leading-5 text-subtle">
          Filter active requests by blood group, district, or hospital name.
        </p>

        <div className="mt-6">
          <PendingRequestsList />
        </div>
      </div>
    </section>
  );
};

export default DonationRequestsPage;
