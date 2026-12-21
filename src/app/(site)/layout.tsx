import { headers } from "next/headers";
import Navbar from "@/components/HomePage/Navbar";
import Footer from "@/components/HomePage/Footer";
import { auth } from "@/lib/auth";

// Layout for the public site: navbar on top, footer at the bottom.
// The dashboard has its own layout (sidebar) and stays outside this group.
export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const session = await auth.api.getSession({ headers: await headers() });
  const user = session
    ? {
        name: session.user.name,
        email: session.user.email,
        image: session.user.image,
      }
    : null;

  return (
    <>
      <Navbar user={user} />
      {children}
      <Footer />
    </>
  );
}
