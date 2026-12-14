import Link from "next/link";
import { Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className="aurora-bg" aria-hidden="true" />
      <Terminal size={28} className="mb-4 text-aurora-cyan" />
      <p className="font-mono text-sm text-text-faint">404</p>
      <h1 className="mt-2 font-display text-2xl font-semibold text-text">This query returned no rows.</h1>
      <p className="mt-3 max-w-sm text-sm text-text-muted">
        The page you&apos;re looking for doesn&apos;t exist, or the route changed. Head back to the homepage to keep exploring.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-aurora-violet px-6 py-3 text-sm font-medium text-white transition-transform hover:scale-[1.03]"
      >
        Back to homepage
      </Link>
    </div>
  );
}
