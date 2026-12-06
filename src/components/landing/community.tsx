import { ArrowUpRight } from "lucide-react";
import { communityUrl } from "@/config/site";
import { invitationMedia } from "@/content/media";

export function CommunityAction() {
  return communityUrl ? (
    <a
      href={communityUrl.href}
      className="button"
      target="_blank"
      rel="noreferrer"
    >
      Join Community
      <ArrowUpRight size={19} aria-hidden="true" />
    </a>
  ) : (
    <div className="community-invitation">
      <button
        className="button"
        disabled
        aria-describedby="community-availability"
      >
        Join Community
      </button>
      <p id="community-availability">Community invite not available yet.</p>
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
            Join a community of people who care about personal safety and
            looking out for one another.
          </p>
        </div>
        <figure className="invitation-media">
          <video
            controls
            playsInline
            preload="none"
            width="720"
            height="1280"
            poster={invitationMedia.poster}
            aria-label="A community invitation from LIMBUZZ"
          >
            <source src={invitationMedia.video} type="video/mp4" />
            <track
              kind="captions"
              src={invitationMedia.captions}
              srcLang="en"
              label="English"
            />
            Your browser does not support video.
          </video>
          <figcaption>A message from LIMBUZZ.</figcaption>
        </figure>
        <div className="community-join">
          <CommunityAction />
        </div>
      </div>
    </section>
  );
}
