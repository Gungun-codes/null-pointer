import { Suspense } from "react";
import SiteHeader from "@/components/SiteHeader";
import AuthForm from "@/components/AuthForm";

export const metadata = { title: "Create account — SchemeSetu" };

export default function SignupPage() {
  return (
    <>
      <SiteHeader />
      <Suspense fallback={null}>
        <AuthForm mode="signup" />
      </Suspense>
    </>
  );
}
