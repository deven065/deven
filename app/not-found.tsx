import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found | Deven Rikame",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="section-number">404</p>
      <h1>This page doesn&apos;t exist.</h1>
      <p>The link may be outdated, or the address may have a typo.</p>
      <Link className="button button-primary" href="/">
        <ArrowLeft size={18} /> Back to the portfolio
      </Link>
    </main>
  );
}
