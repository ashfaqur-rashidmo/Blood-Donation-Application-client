import EditRequestLoader from "@/components/Dashboard/EditRequestLoader";

const EditDonationRequestPage = async ({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ from?: string }>;
}) => {
  const { id } = await params;
  const { from } = await searchParams;

  // Admins come from the all-requests board, donors from their own list.
  const redirectTo =
    from === "all"
      ? "/dashboard/all-blood-donation-request"
      : "/dashboard/my-donation-requests";

  return <EditRequestLoader id={id} redirectTo={redirectTo} />;
};

export default EditDonationRequestPage;
