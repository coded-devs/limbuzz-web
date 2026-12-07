import { MapPin, Mic, Signal } from "lucide-react";

export function Trust() {
  return (
    <section
      id="privacy"
      className="trust-section"
      aria-labelledby="trust-title"
    >
      <div className="container trust-layout">
        <div className="trust-copy">
          <h2 id="trust-title">What to expect.</h2>
          <p className="trust-description">
            A few things to know before you set up your contacts.
          </p>
        </div>
        <div className="trust-facts">
          <article>
            <Signal size={23} aria-hidden="true" />
            <div>
              <h3>Texts, then a call.</h3>
              <p>
                Limbuzz tries to text your chosen contacts before calling your
                main contact. Cellular service and carrier balance are required;
                charges may apply.
              </p>
            </div>
          </article>
          <article>
            <MapPin size={23} aria-hidden="true" />
            <div>
              <h3>Location, if available.</h3>
              <p>
                With permission and a usable location, a separate text can
                follow. The first alert doesn’t wait for it.
              </p>
            </div>
          </article>
          <article>
            <Mic size={23} aria-hidden="true" />
            <div>
              <h3>Your records stay on your phone.</h3>
              <p>
                Session history and permitted audio recordings are stored on
                your phone. Audio isn’t automatically sent to contacts.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
