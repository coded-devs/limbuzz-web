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
          <h2 id="film-title">From setup to session review.</h2>
          <p>A closer look at permissions, an SOS, and closing a session.</p>
        </div>
        <figure className="product-film">
          <video
            controls
            playsInline
            preload="none"
            width="1280"
            height="720"
            poster={productFilm.poster}
            aria-label="Limbuzz product demonstration"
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
        </figure>
      </div>
    </section>
  );
}
