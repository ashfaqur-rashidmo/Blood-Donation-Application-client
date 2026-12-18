import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import CreateDonationRequestForm from "@/components/Dashboard/CreateDonationRequestForm";

const CreateDonationRequestPage = async () => {
  const session = await auth.api.getSession({ headers: await headers() });

  return (
    <CreateDonationRequestForm
      requesterName={session?.user.name ?? ""}
      requesterEmail={session?.user.email ?? ""}
    />
  );
};

export default CreateDonationRequestPage;
