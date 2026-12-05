import Link from "next/link";
import { MapPin, Mic, Signal, ArrowUpRight } from "lucide-react";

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
            Built around the phone you already carry. No account is needed for
            SOS.
          </p>
          <Link className="text-link" href="/privacy">
            How your information is handled
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="trust-facts">
          <article>
            <Signal size={23} aria-hidden="true" />
            <div>
              <h3>Reach your people.</h3>
              <p>
                Ordinary texts and calls, without mobile data. Cellular service,
                a suitable SIM, permissions and available carrier balance still
                matter. Charges may apply.
              </p>
            </div>
          </article>
          <article>
            <MapPin size={23} aria-hidden="true" />
            <div>
              <h3>Your location can follow.</h3>
              <p>
                The first alert doesn’t wait for GPS. With permission and a
                usable fix, a separate location message can follow. No
                continuous tracking.
              </p>
            </div>
          </article>
          <article>
            <Mic size={23} aria-hidden="true" />
            <div>
              <h3>Keep a record on your phone.</h3>
              <p>
                Session history and permitted audio recordings stay on your
                device. Recordings aren’t automatically uploaded or sent to
                contacts.
              </p>
            </div>
          </article>
        </div>
        <p className="trust-limit">
          LIMBUZZ helps you reach out. It cannot guarantee delivery, response or
          rescue, and does not replace emergency services.
        </p>
      </div>
    </section>
  );
}
