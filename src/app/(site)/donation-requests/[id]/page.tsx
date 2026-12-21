import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import RequestDetails from "@/components/Dashboard/RequestDetails";
import { normalizeRole } from "@/data/roles";

const DonationRequestDetailsPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  // This page is private: visitors who are not logged in go to /login.
  const session = await getSession();
  if (!session) redirect("/login");

  const { id } = await params;

  return (
    <section className="mx-auto w-full max-w-[1180px] px-5 py-16">
      <RequestDetails
        id={id}
        backHref="/donation-requests"
        viewer={{
          id: session.user.id,
          name: session.user.name,
          email: session.user.email,
          role: normalizeRole(session.user.role),
        }}
      />
    </section>
  );
};

export default DonationRequestDetailsPage;
