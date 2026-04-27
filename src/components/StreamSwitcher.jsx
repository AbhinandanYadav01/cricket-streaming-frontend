import { useEffect, useMemo, useState } from "react";
import StreamEmbed from "./StreamEmbed";

function StreamSwitcher({ streams = [], title }) {
  const availableStreams = useMemo(
    () =>
      streams
        .filter((stream) => stream?.iframe_url || stream?.url)
        .map((stream, index) => ({
          id: stream.id || index + 1,
          label: stream.label || `Stream ${index + 1}`,
          url: stream.iframe_url || stream.url,
          source_type: stream.source_type || stream.sourceType || stream.type || null,
          original_url: stream.original_url || stream.originalUrl || null,
          was_resolved: Boolean(stream.was_resolved ?? stream.wasResolved),
        })),
    [streams],
  );

  const [activeId, setActiveId] = useState(availableStreams[0]?.id || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setActiveId(availableStreams[0]?.id || null);
    setLoading(true);
  }, [availableStreams]);

  const activeStream =
    availableStreams.find((stream) => stream.id === activeId) || availableStreams[0];

  return (
    <div className="stream-switcher">
      <div className="stream-switcher__tabs">
        {availableStreams.map((stream) => (
          <button
            key={stream.id}
            type="button"
            className={stream.id === activeId ? "is-active" : ""}
            onClick={() => {
              setActiveId(stream.id);
              setLoading(true);
            }}
          >
            {stream.label}
          </button>
        ))}
      </div>

      <div className="stream-switcher__frame-shell">
        {activeStream ? (
          <>
            <StreamEmbed
              key={activeStream.url}
              stream={activeStream}
              title={title || activeStream.label}
              className="stream-switcher__frame"
              onReady={() => setLoading(false)}
              onError={() => setLoading(false)}
            />
            {loading ? <div className="stream-switcher__loading">Loading stream...</div> : null}
          </>
        ) : (
          <div className="stream-switcher__empty">No active stream available.</div>
        )}
      </div>
    </div>
  );
}

export default StreamSwitcher;
