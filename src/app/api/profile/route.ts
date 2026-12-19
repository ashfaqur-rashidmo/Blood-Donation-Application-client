import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { getSession } from "@/lib/session";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

// Update the logged-in user's profile (email is never changed here).
export async function PUT(req: Request) {
  const session = await getSession();
  if (!session) {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  if (!body) {
    return Response.json({ message: "Invalid request body" }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const bloodGroup = typeof body.bloodGroup === "string" ? body.bloodGroup : "";
  const district = typeof body.district === "string" ? body.district : "";
  const upazila = typeof body.upazila === "string" ? body.upazila : "";

  if (!name) {
    return Response.json({ message: "Name is required" }, { status: 400 });
  }

  if (bloodGroup && !BLOOD_GROUPS.includes(bloodGroup)) {
    return Response.json({ message: "Invalid blood group" }, { status: 400 });
  }

  await auth.api.updateUser({
    headers: await headers(),
    body: { name, bloodGroup, district, upazila },
  });

  return Response.json({ message: "Profile updated successfully" });
}
