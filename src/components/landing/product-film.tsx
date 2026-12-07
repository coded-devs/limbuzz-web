"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { productFilm } from "@/content/media";

export function ProductFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasPlayed, setHasPlayed] = useState(false);

  return (
    <section
      className="product-film-section"
      aria-labelledby="film-title"
      id="product-film"
    >
      <div className="container">
        <div className="product-film-heading">
          <h2 id="film-title">
            See Limbuzz in <span className="hero-title-accent">action.</span>
          </h2>
        </div>
        <figure className="product-film">
          <video
            ref={videoRef}
            id="product-film-video"
            controls
            playsInline
            preload="none"
            width="1280"
            height="720"
            poster={productFilm.poster}
            aria-label="Limbuzz product demonstration"
            aria-describedby="film-qualification"
            onPlay={() => setHasPlayed(true)}
          >
            <source src={productFilm.video} type="video/mp4" />
            <track
              kind="subtitles"
              src={productFilm.guide}
              srcLang="en"
              label="English visual guide"
            />
            Your browser does not support video.
          </video>
          {!hasPlayed && (
            <button
              type="button"
              className="product-film-play"
              aria-label="Play the Limbuzz product video"
              aria-controls="product-film-video"
              onClick={() => {
                void videoRef.current?.play().catch(() => undefined);
              }}
            >
              <Play
                size={28}
                fill="currentColor"
                strokeWidth={0}
                aria-hidden="true"
              />
            </button>
          )}
          <p className="sr-only" id="film-qualification">
            Product demonstration; shown outcomes are not guaranteed. Core SMS
            and calls work without mobile data but still require cellular
            service, a SIM card and permissions.
          </p>
        </figure>
      </div>
    </section>
  );
}
