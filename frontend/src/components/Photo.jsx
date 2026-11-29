import { useEffect, useRef, useState } from "react";

/**
 * Responsive photo: srcset for the right file size, focal-point cropping via object-position,
 * fade-in once loaded, and a soft mint fallback if the file is missing.
 * `live` adds a slow drift (Ken Burns) so large photos feel alive.
 */
export default function Photo({ image, className = "", eager = false, sizes = "100vw", live = false, children }) {
  const [state, setState] = useState("loading");
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth > 0) setState("loaded");
  }, []);

  return (
    <div className={`photo ${live ? "live" : ""} ${className} ${state === "failed" ? "photo-fallback" : ""}`}>
      {state !== "failed" && (
        <img
          ref={ref}
          src={image.src}
          srcSet={image.srcSet}
          sizes={sizes}
          width={image.width}
          height={image.height}
          alt={image.alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          style={{ objectPosition: image.pos }}
          className={state === "loaded" ? "in" : ""}
          onLoad={() => setState("loaded")}
          onError={() => setState("failed")}
        />
      )}
      {children}
    </div>
  );
}
