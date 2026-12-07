import { ArrowDown, ArrowUpRight } from "lucide-react";
import { communityUrl } from "@/config/site";
import { DownloadAppTrigger } from "@/components/layout/download-app-trigger";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-layout">
        <h1 id="hero-title">
          A faster way to reach out for{" "}
          <span className="hero-title-accent">help.</span>
        </h1>
        <p className="hero-description">
          Alert your emergency contacts, share your location and make emergency
          calls, even without mobile data.
        </p>
        <div className="hero-actions" id="download">
          <DownloadAppTrigger className="button" mobileArrow />
          {communityUrl ? (
            <a
              className="button button-quiet"
              href={communityUrl.href}
              target="_blank"
              rel="noreferrer"
            >
              Join Community
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          ) : (
            <a className="button button-quiet" href="#community">
              Join Community
              <ArrowDown size={18} aria-hidden="true" />
            </a>
          )}
        </div>
        <p className="hero-note">Reach the right people you need.</p>
      </div>
    </section>
  );
}
