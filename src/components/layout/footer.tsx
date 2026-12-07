import Image from "next/image";
import Link from "next/link";
import { DownloadAppTrigger } from "@/components/layout/download-app-trigger";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Link href="/" className="brand">
              <Image src="/brand/icon.png" alt="" width={38} height={38} />
              <span>Limbuzz</span>
            </Link>
          </div>
          <nav aria-label="Footer navigation">
            <DownloadAppTrigger
              className="footer-download-link"
              showAndroidMark={false}
            />
            <Link href="/#how-it-works">How it works</Link>
            <Link href="/#privacy">Privacy &amp; data</Link>
            <Link href="/#community">Community</Link>
            <Link href="/#faq">FAQ &amp; help</Link>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Limbuzz</span>
          <span>Contact local emergency services in an emergency.</span>
          <a href="#main">Back to top ↑</a>
        </div>
        <p className="android-attribution">
          The Android robot is reproduced or modified from work created and
          shared by Google and used according to terms described in the{" "}
          <a href="https://creativecommons.org/licenses/by/3.0/">
            Creative Commons 3.0 Attribution License
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
