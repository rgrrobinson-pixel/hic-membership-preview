import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "HIC Membership",
  description: "Human in Command — annual membership.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <header className="border-b border-black/10 px-6 py-4 flex items-center justify-between">
          <Link href="/" className="font-semibold tracking-tight">
            Human in Command
          </Link>
          <nav className="flex gap-5 text-sm">
            <Link href="/modules">Modules</Link>
            <Link href="/weekly-review">Weekly Review</Link>
            <Link href="/brain">Brain</Link>
            <Link href="/account">Account</Link>
          </nav>
        </header>
        <main className="flex-1 px-6 py-10 max-w-3xl mx-auto w-full">{children}</main>
        <footer className="border-t border-black/10 px-6 py-6 text-xs text-black/50 flex justify-between">
          <span>humanincommand.ai</span>
          <Link href="/privacy">Privacy</Link>
        </footer>
      </body>
    </html>
  );
}
