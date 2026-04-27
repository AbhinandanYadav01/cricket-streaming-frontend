import { useEffect, useMemo, useRef, useState } from "react";
import Hls from "hls.js";

function inferSourceType(stream) {
  const explicitType = String(
    stream?.source_type || stream?.sourceType || stream?.type || "",
  ).toLowerCase();

  if (explicitType === "hls" || explicitType === "iframe") {
    return explicitType;
  }

  const url = String(stream?.iframe_url || stream?.url || "").toLowerCase();
  return url.includes(".m3u8") ? "hls" : "iframe";
}

function StreamEmbed({ stream, title, className, onReady, onError }) {
  const videoRef = useRef(null);
  const [nativeLoaded, setNativeLoaded] = useState(false);
  const url = stream?.iframe_url || stream?.url || "";
  const sourceType = useMemo(() => inferSourceType(stream), [stream]);

  useEffect(() => {
    setNativeLoaded(false);

    if (!url || sourceType !== "hls") {
      return undefined;
    }

    const video = videoRef.current;

    if (!video) {
      return undefined;
    }

    if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
      });

      hls.loadSource(url);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        onReady?.();
        void video.play().catch(() => {});
      });
      hls.on(Hls.Events.ERROR, (_, data) => {
        if (data?.fatal) {
          hls.destroy();
          onError?.();
        }
      });

      return () => {
        hls.destroy();
      };
    }

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = url;
      return undefined;
    }

    onError?.();
    return undefined;
  }, [onError, onReady, sourceType, url]);

  if (!url) {
    return <div className={className}>Stream not available</div>;
  }

  if (sourceType === "hls") {
    return (
      <video
        key={url}
        ref={videoRef}
        className={className}
        controls
        autoPlay
        playsInline
        muted
        onLoadedMetadata={() => {
          setNativeLoaded(true);
          onReady?.();
        }}
        onCanPlay={() => {
          if (!nativeLoaded) {
            onReady?.();
          }
        }}
        onError={() => onError?.()}
      />
    );
  }

  return (
    <iframe
      key={url}
      className={className}
      src={url}
      title={title}
      allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
      onLoad={() => onReady?.()}
      onError={() => onError?.()}
    />
  );
}

export default StreamEmbed;
