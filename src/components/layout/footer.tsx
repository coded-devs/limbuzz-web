import Image from "next/image";
import Link from "next/link";
import { communityUrl } from "@/config/site";
import { DownloadAppTrigger } from "@/components/layout/download-app-trigger";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand-column">
            <Link href="/" className="footer-brand" aria-label="Limbuzz home">
              <Image
                src="/brand/limbuzz-logo-white.svg"
                alt="Limbuzz. Every second matters."
                width={1153}
                height={257}
              />
            </Link>
          </div>

          <div className="footer-column">
            <h2 className="footer-heading">Explore</h2>
            <nav aria-label="Explore">
              <Link href="/#how-it-works">How it works</Link>
              <Link href="/#privacy">Features</Link>
              <Link href="/#faq">FAQ</Link>
              <DownloadAppTrigger
                className="footer-download-link"
                showAndroidMark={false}
              />
            </nav>
          </div>

          <div className="footer-column">
            <h2 className="footer-heading">Connect</h2>
            <nav aria-label="Connect">
              {communityUrl && (
                <a
                  href={communityUrl.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  Join Community
                </a>
              )}
            </nav>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Limbuzz Technologies and Innovations
          </span>
          <Link className="footer-privacy-link" href="/#privacy">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
