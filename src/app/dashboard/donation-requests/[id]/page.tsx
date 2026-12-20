import { requireAuth } from "@/lib/session";
import RequestDetails from "@/components/Dashboard/RequestDetails";

const DonationRequestDetailsPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const session = await requireAuth();
  const { id } = await params;

  return (
    <RequestDetails
      id={id}
      backHref="/dashboard/my-donation-requests"
      viewer={{
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
      }}
    />
  );
};

export default DonationRequestDetailsPage;
