import { productFilm } from "@/content/media";

export function ProductFilm() {
  return (
    <section
      className="product-film-section"
      aria-labelledby="film-title"
      id="product-film"
    >
      <div className="container">
        <div className="product-film-heading">
          <h2 id="film-title">See how it works.</h2>
          <p>Setup, SOS and session review.</p>
        </div>
        <figure className="product-film">
          <video
            controls
            playsInline
            preload="none"
            width="1280"
            height="720"
            poster={productFilm.poster}
            aria-label="LIMBUZZ product demonstration"
            aria-describedby="film-qualification"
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
          <figcaption id="film-qualification">
            Product demonstration, not an Android screen recording. The actual
            flow tries SMS before calling.
          </figcaption>
          <details className="media-transcript">
            <summary>What the film shows</summary>
            <p>{productFilm.transcript}</p>
          </details>
        </figure>
      </div>
    </section>
  );
}
