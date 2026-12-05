import { ArrowUpRight } from "lucide-react";
import { communityUrl } from "@/config/site";
import { testerFormUrl } from "@/content/testing";
import { invitationMedia } from "@/content/media";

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
            Everyone deserves a way to reach out. Let’s build it with the people
            who will use it.
          </p>
          <div className="tester-invitation" id="testing">
            <h3>Become a founding tester.</h3>
            <p>
              We’re inviting Android users to a 10-day testing programme. Try
              LIMBUZZ in controlled simulations with consenting contacts, and
              tell us what works and what needs to be better.
            </p>
            <a href={testerFormUrl} className="button">
              Become a tester
              <ArrowUpRight size={19} aria-hidden="true" />
            </a>
            <p className="tester-note">
              Apply through Google Forms. Registration doesn’t guarantee
              selection. Selected testers receive instructions for the 10-day
              programme.
            </p>
          </div>
        </div>
        <figure className="invitation-media">
          <video
            controls
            playsInline
            preload="none"
            width="720"
            height="1280"
            poster={invitationMedia.poster}
            aria-label="An invitation to help shape LIMBUZZ"
          >
            <source src={invitationMedia.video} type="video/mp4" />
            <track
              kind="captions"
              src={invitationMedia.captions}
              srcLang="en"
              label="English"
            />
            Your browser does not support video. Read the invitation below.
          </video>
          <figcaption>An invitation from LIMBUZZ.</figcaption>
          <details className="media-transcript">
            <summary>Read the invitation</summary>
            <p>{invitationMedia.transcript}</p>
          </details>
        </figure>
        <div className="community-join">
          <div>
            <h3>Keep the conversation going.</h3>
            <p className="community-note">
              Our community is for conversation, not emergency response.
            </p>
          </div>
          <CommunityAction />
        </div>
      </div>
    </section>
  );
}
