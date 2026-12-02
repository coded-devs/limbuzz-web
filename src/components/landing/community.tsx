import { ArrowUpRight } from "lucide-react";
import { communityUrl } from "@/config/site";

export function CommunityAction() {
  return communityUrl ? (
    <a href={communityUrl.href} className="button">
      Join the community
      <ArrowUpRight size={19} aria-hidden="true" />
    </a>
  ) : (
    <div className="community-invitation">
      <button
        className="button"
        disabled
        aria-describedby="community-availability"
      >
        Join the community
      </button>
      <p id="community-availability">Invitation coming soon.</p>
    </div>
  );
}

export function Community() {
  return (
    <section
      id="community"
      className="community-section"
      aria-labelledby="community-title"
    >
      <div className="container community-layout">
        <div className="community-copy">
          <h2 id="community-title">
            Safety shouldn’t
            <br />
            be a privilege.
          </h2>
          <p>
            Everyone deserves a way to reach out. Join the LIMBUZZ community for
            conversations about personal safety, everyday preparedness and
            looking out for one another.
          </p>
        </div>
        <div className="community-join">
          <CommunityAction />
          <p className="community-note">
            For conversation. Not an emergency response channel.
          </p>
        </div>
      </div>
    </section>
  );
}
