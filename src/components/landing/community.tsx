"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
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
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasPlayed, setHasPlayed] = useState(false);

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
            be <span className="hero-title-accent">a privilege.</span>
          </h2>
          <p>
            Join a community of people who care about personal safety and
            looking out for one another.
          </p>
          <CommunityAction />
        </div>
        <figure className="invitation-media">
          <div className="invitation-player">
            <video
              ref={videoRef}
              id="founder-message-video"
              controls
              playsInline
              preload="none"
              width="720"
              height="1280"
              poster={invitationMedia.poster}
              aria-label="A message from our founder"
              onPlay={() => setHasPlayed(true)}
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
            {!hasPlayed && (
              <button
                type="button"
                className="invitation-media-play"
                aria-label="Play the founder message"
                aria-controls="founder-message-video"
                onClick={() => {
                  void videoRef.current?.play().catch(() => undefined);
                }}
              >
                <Play
                  size={27}
                  fill="currentColor"
                  strokeWidth={0}
                  aria-hidden="true"
                />
              </button>
            )}
          </div>
          <figcaption>A message from our founder.</figcaption>
        </figure>
      </div>
    </section>
  );
}
