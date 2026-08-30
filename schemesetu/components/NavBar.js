"use client";

import { useState } from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import SignOutButton from "./SignOutButton";

export default function NavBar({ userEmail }) {
  const [open, setOpen] = useState(false);

  const links = (
    <>
      <Link href="/news" className="nav-link nav-ghost" onClick={() => setOpen(false)}>
        News
      </Link>
      <Link href="/community" className="nav-link nav-ghost" onClick={() => setOpen(false)}>
        Community
      </Link>
      {userEmail ? (
        <>
          <Link href="/match" className="nav-link nav-ghost" onClick={() => setOpen(false)}>
            {userEmail}
          </Link>
          <SignOutButton />
        </>
      ) : (
        <>
          <Link href="/login" className="nav-link nav-ghost" onClick={() => setOpen(false)}>
            Log in
          </Link>
          <Link href="/signup" className="nav-cta" onClick={() => setOpen(false)}>
            Begin
          </Link>
        </>
      )}
    </>
  );

  return (
    <>
      {/* Desktop row */}
      <div className="nav-actions nav-actions-desktop">
        {links}
        <ThemeToggle />
      </div>

      {/* Mobile: hamburger trigger */}
      <div className="nav-actions-mobile">
        <ThemeToggle />
        <button
          type="button"
          className="nav-burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile: dropdown panel */}
      {open && (
        <div className="mobile-menu">
          <div className="mobile-menu-links">{links}</div>
        </div>
      )}
    </>
  );
}