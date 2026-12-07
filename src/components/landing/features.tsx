import {
  History,
  MapPin,
  MessageSquareText,
  Mic,
  PhoneCall,
  WifiOff,
} from "lucide-react";

const features = [
  {
    icon: WifiOff,
    title: "Works offline",
    description: "No internet connection needed for emergency texts and calls.",
  },
  {
    icon: MessageSquareText,
    title: "Emergency SMS",
    description:
      "Automatically alert your emergency contacts when you activate SOS.",
  },
  {
    icon: PhoneCall,
    title: "Automatic calls",
    description:
      "Automatically call your main emergency contact during an emergency.",
  },
  {
    icon: MapPin,
    title: "Location sharing",
    description:
      "Share your location with emergency contacts so they know where you are.",
  },
  {
    icon: Mic,
    title: "Voice recording",
    description: "Record audio during an emergency and keep it on your phone.",
  },
  {
    icon: History,
    title: "Emergency history",
    description:
      "Access records and saved recordings from previous emergencies.",
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="features-section"
      aria-labelledby="features-title"
    >
      <div className="container">
        <header className="features-heading">
          <h2 id="features-title">Safety at your fingertips.</h2>
          <p>The tools you need to reach out quickly in an emergency.</p>
        </header>
        <div className="features-grid">
          {features.map(({ icon: Icon, title, description }) => (
            <article className="feature-card" key={title}>
              <span className="feature-icon" aria-hidden="true">
                <Icon size={22} strokeWidth={1.8} />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
