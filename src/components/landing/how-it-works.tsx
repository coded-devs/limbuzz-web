import { SOSWalkthrough } from "./sos-walkthrough";

export function HowItWorks() {
  return (
    <section
      className="how-section"
      id="how-it-works"
      aria-labelledby="how-title"
    >
      <div className="container">
        <SOSWalkthrough />
      </div>
    </section>
  );
}
