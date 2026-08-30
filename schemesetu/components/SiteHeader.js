import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import NavBar from "./NavBar";

export default async function SiteHeader() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="site-header">
      <div className="nav">
        <Link href="/" className="wordmark">
          <Image
            src="/logo-mark.png"
            alt="SchemeSetu"
            width={34}
            height={17}
            className="mark"
            priority
          />
          <span>SchemeSetu</span>
        </Link>

        <NavBar userEmail={user?.email || null} />
      </div>
    </header>
  );
}