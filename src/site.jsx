import { useEffect, useRef, useState } from "react";
import wordmark from "./assets/heya-wordmark.svg";

// Shared by the homepage and the What's new page.
export function Wordmark() {
  return (
    <img
      className="wordmark"
      src={wordmark}
      alt="Heya"
      width="147"
      height="70"
    />
  );
}

/**
 * A short looping product clip from the Heya demo salon. The video exists
 * only while the clip is near the screen (a browser decodes only a few
 * videos at once); otherwise its last frame shows as a picture. With reduced
 * motion it never plays by itself and offers a play control instead.
 */
export function Clip({
  name,
  label,
  phone = false,
  width,
  height,
  videoRef,
  onTimeUpdate,
}) {
  const box = useRef(null);
  const [near, setNear] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true);
      return;
    }
    if (!("IntersectionObserver" in window)) {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setNear(entry.isIntersecting),
      { rootMargin: "120px 0px" },
    );
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  const size = width
    ? { width, height }
    : { width: phone ? 780 : 1280, height: phone ? 1560 : 800 };
  const poster = `/clips/${name}-poster.jpg`;

  return (
    <div ref={box} className="clip-box">
      {near || still ? (
        <video
          ref={videoRef}
          onTimeUpdate={onTimeUpdate}
          className="clip"
          {...size}
          muted
          loop
          playsInline
          autoPlay={!still}
          controls={still}
          preload={still ? "none" : "auto"}
          poster={poster}
          aria-label={label}
        >
          <source src={`/clips/${name}.mp4`} type="video/mp4" />
          <source src={`/clips/${name}.webm`} type="video/webm" />
          <img src={`/clips/${name}.gif`} alt={label} />
        </video>
      ) : (
        <img className="clip" {...size} src={poster} alt={label} />
      )}
    </div>
  );
}

export function Showcase({
  id,
  eyebrow,
  title,
  text,
  clip,
  phone,
  flip,
  children,
}) {
  return (
    <div
      className={flip ? "showcase is-flipped" : "showcase"}
      id={id}
      data-reveal
    >
      <figure className={phone ? "showcase-media is-phone" : "showcase-media"}>
        <div
          className={
            phone
              ? "device phone-device"
              : clip.width
                ? "device is-compact"
                : "device"
          }
        >
          <Clip
            name={clip.name}
            label={clip.label}
            phone={phone}
            width={clip.width}
            height={clip.height}
            videoRef={clip.videoRef}
            onTimeUpdate={clip.onTimeUpdate}
          />
        </div>
        {clip.caption ? <figcaption>{clip.caption}</figcaption> : null}
      </figure>
      <div className="feature-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="section-heading">{title}</h2>
        <p className="section-copy">{text}</p>
        {children}
      </div>
    </div>
  );
}
