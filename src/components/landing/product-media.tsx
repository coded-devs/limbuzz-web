import { walkthroughMedia } from "@/content/media";

export function ProductMedia() {
  const { video, poster, captions, transcript } = walkthroughMedia;
  const available = video && poster && captions && transcript;
  return (
    <figure
      className={
        available ? "product-media media-ready" : "product-media media-awaiting"
      }
    >
      {available ? (
        <>
          <video
            controls
            playsInline
            preload="none"
            poster={poster}
            aria-label="LIMBUZZ Android app walkthrough"
          >
            <source src={video} type="video/mp4" />
            <track
              kind="captions"
              src={captions}
              srcLang="en"
              label="English"
              default
            />
            Your browser does not support this video. Read the transcript below.
          </video>
          <details className="media-transcript">
            <summary>Read the walkthrough transcript</summary>
            <p>{transcript}</p>
          </details>
        </>
      ) : (
        <div
          className="media-pending"
          role="img"
          aria-label="LIMBUZZ Android app recording, coming soon"
        >
          <span className="media-pending-label">Coming soon</span>
          <strong>
            Inside
            <br />
            LIMBUZZ.
          </strong>
          <span className="media-pending-caption">App walkthrough</span>
        </div>
      )}
      {available && <figcaption>Inside the Android app.</figcaption>}
    </figure>
  );
}
