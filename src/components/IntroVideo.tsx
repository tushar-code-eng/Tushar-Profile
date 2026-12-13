import { introVideo, profile } from "@/data/site";

export default function IntroVideo() {
  const { type, src, poster } = introVideo;

  if (!src) {
    return (
      <div className="video-frame video-placeholder">
        <div className="play-ring" aria-hidden>
          <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
        <p className="video-placeholder-title">Meet {profile.name.split(" ")[0]}</p>
        <p className="video-placeholder-sub">Intro video coming soon</p>
      </div>
    );
  }

  if (type === "youtube" || type === "vimeo") {
    const url =
      type === "youtube"
        ? `https://www.youtube-nocookie.com/embed/${src}?rel=0&modestbranding=1`
        : `https://player.vimeo.com/video/${src}?title=0&byline=0&portrait=0`;
    return (
      <div className="video-frame">
        <iframe
          src={url}
          title={`${profile.name} introduction`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="video-frame">
      <video src={src} poster={poster} controls playsInline preload="metadata" />
    </div>
  );
}
