import { ArrowDown, ArrowUpRight } from "lucide-react";
import { mvpBuild } from "@/config/mvp-build";
import { communityUrl } from "@/config/site";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-layout">
        <div className="hero-heading">
          <p className="eyebrow">
            <span className="signal-mark" /> Personal safety for Android
          </p>
          <h1 id="hero-title">
            <span className="hero-title-line">Getting help</span>
            <span className="hero-title-line">
              shouldn’t be{" "}
              <span className="hero-title-accent">complicated.</span>
            </span>
          </h1>
        </div>
        <div className="hero-copy">
          <p className="hero-description">
            LIMBUZZ is a personal safety app that helps you alert the people you
            trust when you need help.
          </p>
          <div className="hero-actions" id="download">
            <a
              href={mvpBuild.url}
              className="button"
              aria-describedby="download-disclosure"
            >
              Download App
              <ArrowUpRight size={19} aria-hidden="true" />
            </a>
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
          <p className="availability" id="download-disclosure">
            Early Android build. Don’t rely on it in an emergency.
          </p>
        </div>
      </div>
      <div className="container hero-footnote">
        <a href="#how-it-works">
          See how it works <ArrowDown size={16} aria-hidden="true" />
        </a>
        <p>
          SOS uses SMS and calls, not mobile data.
          <span>Cellular service is required.</span>
        </p>
      </div>
    </section>
  );
}
