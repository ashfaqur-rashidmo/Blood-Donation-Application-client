import MyDonationRequestsTable from "@/components/Dashboard/DonationRequestsTable";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

const MyDonationRequestsPage = async () => {
   const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect("/login");

  return (
    <section>
      <h1 className="text-2xl leading-8 font-bold text-ink">My Donation Requests</h1>
      <p className="mt-1 mb-6 text-sm leading-5 text-subtle">
        Every request you created, with its current status.
      </p>
      <MyDonationRequestsTable userId={session.user.id}/>
    </section>
  );
};

export default MyDonationRequestsPage;
