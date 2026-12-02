import Link from "next/link";
import { ArrowDown, ArrowUpRight, Smartphone } from "lucide-react";
import { communityUrl } from "@/config/site";
import { isPublicRelease, release } from "@/config/release";
import { ConnectionGraphic } from "./connection-graphic";

export function Hero() {
  const available = isPublicRelease(release);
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
            Hold SOS for three seconds. LIMBUZZ helps your Android phone text
            your trusted contacts, then call your primary contact.
          </p>
          <div className="hero-actions">
            {available ? (
              <Link href="/download" className="button">
                Get LIMBUZZ for Android
                <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
            ) : (
              <a href="#how-it-works" className="button">
                See how SOS works
                <ArrowDown size={19} aria-hidden="true" />
              </a>
            )}
            <a
              className="button button-quiet"
              href={communityUrl?.href ?? "#community"}
            >
              Join the community
              {communityUrl ? (
                <ArrowUpRight size={18} aria-hidden="true" />
              ) : (
                <ArrowDown size={18} aria-hidden="true" />
              )}
            </a>
          </div>
          <p className="availability">
            <Smartphone size={14} aria-hidden="true" /> Android MVP{" "}
            <span aria-hidden="true">·</span>{" "}
            {available ? (
              "Public release available"
            ) : (
              <Link href="/download">Public release in preparation</Link>
            )}
          </p>
        </div>
        <figure className="hero-connection">
          <ConnectionGraphic />
        </figure>
      </div>
      <div className="container hero-footnote">
        <a href="#privacy">
          Made for real life <ArrowDown size={16} aria-hidden="true" />
        </a>
        <p>
          SMS without mobile data.
          <span>Cellular service and permissions still required.</span>
        </p>
      </div>
    </section>
  );
}
