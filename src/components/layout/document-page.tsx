import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function DocumentPage({
  label,
  title,
  intro,
  children,
}: {
  label: string;
  title: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <div className="container document-page">
      <Link href="/" className="text-link">
        <ArrowLeft size={16} aria-hidden="true" />
        Back to LIMBUZZ
      </Link>
      <div className="document-heading">
        <p className="eyebrow">{label}</p>
        <h1>{title}</h1>
        <p className="lead">{intro}</p>
      </div>
      <div className="document-body">{children}</div>
      <nav className="document-navigation" aria-label="LIMBUZZ information">
        <Link href="/download">Android release</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <Link href="/support">Support</Link>
      </nav>
    </div>
  );
}
