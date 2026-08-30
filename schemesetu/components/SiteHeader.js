import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import SignOutButton from "./SignOutButton";

export default async function SiteHeader() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="site-header">
      <div className="nav">
        <Link href="/" className="wordmark">
          <svg className="mark" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="13" cy="13" r="12" stroke="#A9812E" strokeWidth="1" />
            <path
              d="M8 13.5L11.5 17L18 9"
              stroke="#A9812E"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>SchemeSetu</span>
        </Link>

        <div className="nav-actions">
          <Link href="/news" className="nav-link nav-ghost">
            News
          </Link>
          <Link href="/community" className="nav-link nav-ghost">
            Community
          </Link>
          {user ? (
            <>
              <Link href="/match" className="nav-link nav-ghost">
                {user.email}
              </Link>
              <SignOutButton />
            </>
          ) : (
            <>
              <Link href="/login" className="nav-link nav-ghost">
                Log in
              </Link>
              <Link href="/signup" className="nav-cta">
                Begin
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}