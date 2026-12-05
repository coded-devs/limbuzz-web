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
          <h2 id="film-title">A closer look.</h2>
          <p>From choosing your people to reviewing an emergency session.</p>
        </div>
        <figure className="product-film">
          <video
            controls
            playsInline
            preload="none"
            width="1280"
            height="720"
            poster={productFilm.poster}
            aria-label="LIMBUZZ product demonstration film"
            aria-describedby="film-qualification"
          >
            <source src={productFilm.video} type="video/mp4" />
            <track
              kind="subtitles"
              src={productFilm.guide}
              srcLang="en"
              label="English visual guide"
            />
            Your browser does not support video. Read the visual guide below.
          </video>
          <figcaption id="film-qualification">
            Product demonstration. SMS is attempted before the call. Location
            needs permission and a usable fix; texts and calls need cellular
            service. Shown outcomes aren’t guaranteed.
          </figcaption>
          <details className="media-transcript">
            <summary>Read the film’s visual guide</summary>
            <p>{productFilm.transcript}</p>
          </details>
        </figure>
      </div>
    </section>
  );
}
