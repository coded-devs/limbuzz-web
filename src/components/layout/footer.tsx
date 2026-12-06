import Image from "next/image";
import Link from "next/link";
import { mvpBuild } from "@/config/mvp-build";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Link href="/" className="brand">
              <Image src="/brand/icon.png" alt="" width={38} height={38} />
              <span>LIMBUZZ</span>
            </Link>
          </div>
          <nav aria-label="Footer navigation">
            <a href={mvpBuild.url}>Download App</a>
            <Link href="/#how-it-works">How it works</Link>
            <Link href="/#privacy">Privacy &amp; data</Link>
            <Link href="/#community">Community</Link>
            <Link href="/#faq">FAQ &amp; help</Link>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} LIMBUZZ</span>
          <span>Contact local emergency services in an emergency.</span>
          <a href="#main">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
