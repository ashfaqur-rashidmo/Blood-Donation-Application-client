import RequestDetails from "@/components/Dashboard/RequestDetails";

const DonationRequestDetailsPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;

  return <RequestDetails id={id} backHref="/dashboard/my-donation-requests" />;
};

export default DonationRequestDetailsPage;
