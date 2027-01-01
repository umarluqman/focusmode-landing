import Link from "next/link";
import { Footer } from "@/components/footer";
import { Wordmark } from "@/components/logo";
import { ResendForm } from "@/components/resend-form";

export const metadata = {
  title: "Recover v2 Pro",
  robots: { index: false, follow: false },
};

export default function SignInPage() {
  return (
    <>
      <main id="main" className="container grid min-h-[60vh] place-items-center py-16">
        <div className="w-full max-w-md rounded-[20px] border border-border bg-card p-8 text-center">
          <h1 className="mb-4 flex justify-center">
            <Wordmark />
          </h1>
          <p className="text-lg font-semibold">focusmode 3 uses license keys, not sign-in.</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Had Pro on v2? Enter the email you paid with and we&apos;ll send your free lifetime Unlimited key.
          </p>
          <ResendForm className="mt-6 text-left" />
          <p className="mt-6 text-xs text-muted-foreground">
            Need help?{" "}
            <Link href="/license/" className="font-semibold text-foreground underline underline-offset-4">
              Find my license key
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
