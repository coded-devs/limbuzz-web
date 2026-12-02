import Link from "next/link";
import { MapPin, Mic, Signal, ArrowUpRight } from "lucide-react";
import { ProductMedia } from "./product-media";

export function Trust() {
  return (
    <section
      id="privacy"
      className="trust-section"
      aria-labelledby="trust-title"
    >
      <div className="container trust-layout">
        <div className="trust-copy">
          <h2 id="trust-title">
            No mobile data.
            <br />
            <span>Still a way to reach out.</span>
          </h2>
          <p className="trust-description">
            LIMBUZZ works with your phone’s ordinary text and calling
            capabilities. No account is needed for SOS.
          </p>
          <div className="trust-facts">
            <article>
              <Signal size={23} aria-hidden="true" />
              <div>
                <h3>Texts and calls, without mobile data.</h3>
                <p>
                  You still need cellular service, a suitable SIM and
                  permissions. Your carrier’s charges apply.
                </p>
              </div>
            </article>
            <article>
              <MapPin size={23} aria-hidden="true" />
              <div>
                <h3>Your location can follow.</h3>
                <p>
                  Location is collected alongside the first alert. With
                  permission and a usable fix, a separate message can follow.
                  This isn’t continuous tracking.
                </p>
              </div>
            </article>
            <article>
              <Mic size={23} aria-hidden="true" />
              <div>
                <h3>A record on your phone.</h3>
                <p>
                  Session history and permitted audio recordings stay on your
                  device. Recordings aren’t automatically uploaded or sent to
                  contacts.
                </p>
              </div>
            </article>
          </div>
          <Link className="text-link" href="/privacy">
            How your information is handled
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <ProductMedia />
        <p className="trust-limit">
          LIMBUZZ helps you reach out. It cannot guarantee delivery, response or
          rescue, and does not replace emergency services.
        </p>
      </div>
    </section>
  );
}
