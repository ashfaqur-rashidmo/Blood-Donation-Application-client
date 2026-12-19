import { requireAuth } from "@/lib/session";
import { normalizeRole } from "@/data/roles";
import ProfileForm from "@/components/Dashboard/ProfileForm";

const ProfilePage = async () => {
  const session = await requireAuth();

  return (
    <section>
      <h1 className="text-2xl leading-8 font-bold text-ink">My Profile</h1>
      <p className="mt-1 mb-6 text-sm leading-5 text-subtle">
        View your donor details or update them at any time.
      </p>

      <ProfileForm
        user={{
          name: session.user.name,
          email: session.user.email,
          image: session.user.image,
          role: normalizeRole(session.user.role),
          bloodGroup: session.user.bloodGroup,
          district: session.user.district,
          upazila: session.user.upazila,
        }}
      />
    </section>
  );
};

export default ProfilePage;
