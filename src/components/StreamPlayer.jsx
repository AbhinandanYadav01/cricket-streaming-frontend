import { useCallback, useEffect, useRef, useState } from "react";
import "./StreamPlayer.css";
import StreamEmbed from "./StreamEmbed";

const SWITCH_DELAY_MS = 1500;
const STREAM_LOAD_TIMEOUT_MS = 4000;

function StreamPlayer({ matchId }) {
  const [streams, setStreams] = useState([]);
  const [currentStreamIndex, setCurrentStreamIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const attemptedStreamsRef = useRef(new Set());
  const switchTimeoutRef = useRef(null);
  const loadTimeoutRef = useRef(null);
  const fetchControllerRef = useRef(null);

  const clearSwitchTimeout = useCallback(() => {
    if (switchTimeoutRef.current) {
      clearTimeout(switchTimeoutRef.current);
      switchTimeoutRef.current = null;
    }
  }, []);

  const clearLoadTimeout = useCallback(() => {
    if (loadTimeoutRef.current) {
      clearTimeout(loadTimeoutRef.current);
      loadTimeoutRef.current = null;
    }
  }, []);

  const scheduleNextStream = useCallback(() => {
    clearSwitchTimeout();
    clearLoadTimeout();

    if (streams.length === 0) {
      setLoading(false);
      setError("Stream not available");
      return;
    }

    const nextIndex = streams.findIndex(
      (_, index) => !attemptedStreamsRef.current.has(index),
    );

    if (nextIndex === -1) {
      setLoading(false);
      setError("Stream not available");
      return;
    }

    setLoading(true);
    setError("");

    switchTimeoutRef.current = setTimeout(() => {
      setCurrentStreamIndex(nextIndex);
    }, SWITCH_DELAY_MS);
  }, [clearLoadTimeout, clearSwitchTimeout, streams]);

  const handleStreamFailure = useCallback(() => {
    if (streams.length === 0) {
      setLoading(false);
      setError("Stream not available");
      return;
    }

    attemptedStreamsRef.current.add(currentStreamIndex);
    scheduleNextStream();
  }, [currentStreamIndex, scheduleNextStream, streams.length]);

  const fetchStreams = useCallback(async () => {
    if (!matchId) {
      setStreams([]);
      setLoading(false);
      setError("Stream not available");
      return;
    }

    clearSwitchTimeout();
    clearLoadTimeout();
    attemptedStreamsRef.current = new Set();
    setLoading(true);
    setError("");
    setCurrentStreamIndex(0);

    if (fetchControllerRef.current) {
      fetchControllerRef.current.abort();
    }

    const controller = new AbortController();
    fetchControllerRef.current = controller;

    try {
      const response = await fetch(`/api/match/${matchId}/streams`, {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("Failed to fetch streams");
      }

      const data = await response.json();
      const nextStreams = Array.isArray(data?.streams)
        ? data.streams
            .filter((stream) => typeof stream?.url === "string" && stream.url.trim())
            .map((stream) => ({
              url: stream.url,
              source_type: stream.source_type || stream.sourceType || stream.type || null,
            }))
        : [];

      setStreams(nextStreams);

      if (nextStreams.length === 0) {
        setLoading(false);
        setError("Stream not available");
      }
    } catch (fetchError) {
      if (fetchError.name === "AbortError") {
        return;
      }

      setStreams([]);
      setLoading(false);
      setError("Stream not available");
    }
  }, [clearLoadTimeout, clearSwitchTimeout, matchId]);

  useEffect(() => {
    fetchStreams();

    return () => {
      clearLoadTimeout();
      clearSwitchTimeout();

      if (fetchControllerRef.current) {
        fetchControllerRef.current.abort();
      }
    };
  }, [clearLoadTimeout, clearSwitchTimeout, fetchStreams]);

  const currentStream = streams[currentStreamIndex] || null;

  useEffect(() => {
    if (!currentStream?.url || error) {
      clearLoadTimeout();
      return;
    }

    clearLoadTimeout();
    loadTimeoutRef.current = setTimeout(() => {
      handleStreamFailure();
    }, STREAM_LOAD_TIMEOUT_MS);

    return () => {
      clearLoadTimeout();
    };
  }, [clearLoadTimeout, currentStream, error, handleStreamFailure]);

  return (
    <div className="stream-player">
      <div className="stream-player__header">
        <span className="stream-player__label">
          {streams.length > 0
            ? `Stream ${currentStreamIndex + 1} / ${streams.length}`
            : "No streams"}
        </span>
        <button
          type="button"
          className="stream-player__retry"
          onClick={fetchStreams}
        >
          Retry
        </button>
      </div>

      <div className="stream-player__frame-wrapper">
        {currentStream?.url && !error ? (
          <StreamEmbed
            key={currentStream.url}
            stream={currentStream}
            className="stream-player__frame"
            title={`Live stream ${currentStreamIndex + 1}`}
            onReady={() => {
              clearLoadTimeout();
              setLoading(false);
              setError("");
            }}
            onError={handleStreamFailure}
          />
        ) : (
          <div className="stream-player__placeholder">Stream not available</div>
        )}

        {loading ? (
          <div className="stream-player__overlay">Switching stream...</div>
        ) : null}
      </div>

      {error ? <p className="stream-player__error">{error}</p> : null}
    </div>
  );
}

export default StreamPlayer;
