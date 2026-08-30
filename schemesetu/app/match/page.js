import { redirect } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SchemeMatcher from "@/components/SchemeMatcher";
import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Find my schemes — SchemeSetu" };

export default async function MatchPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Middleware already guards this route; this is a defense-in-depth check.
  if (!user) {
    redirect("/login?next=/match");
  }

  return (
    <>
      <SiteHeader />
      <section>
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Your profile</p>
            <h2>Tell us about your project</h2>
          </div>
          <SchemeMatcher />
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
