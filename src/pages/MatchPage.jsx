import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import TeamIdentity from "../components/TeamIdentity";
import { apiRequest } from "../lib/api";
import StreamSwitcher from "../components/StreamSwitcher";

function MatchPage() {
  const { slug = "" } = useParams();
  const [match, setMatch] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [fallbackIndex, setFallbackIndex] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function loadMatch() {
      try {
        setLoading(true);
        const data = await apiRequest(`/api/matches/slug/${slug}`);

        if (!cancelled) {
          setMatch(data.match);
          setError("");
          setFallbackIndex(0);
        }
      } catch (requestError) {
        if (!cancelled) {
          setError(requestError.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadMatch();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  const streamOptions = useMemo(() => match?.streams || [], [match]);
  const activePrimaryStream = streamOptions[fallbackIndex] || null;
  const primaryView = activePrimaryStream ? [activePrimaryStream] : streamOptions.slice(0, 1);

  if (loading) {
    return (
      <main id="content" className="layout cricket-page">
        <p className="api-state">Loading watch page…</p>
      </main>
    );
  }

  if (error || !match) {
    return (
      <main id="content" className="layout cricket-page">
        <p className="api-state api-state--error">{error || "Match not found"}</p>
      </main>
    );
  }

  return (
    <main id="content" className="layout cricket-page">
      <section className="watch-page">
        <div className="section-head">
          <h2>Watch Match</h2>
          <Link to="/">Back Home</Link>
        </div>

        <div className="watch-page__player-card">
          <StreamSwitcher streams={primaryView} title={match.title} />

          <div className="watch-page__meta">
            <div className="watch-page__title-row">
              <div>
                <p className="section-label">Live coverage</p>
                <h1>{match.title}</h1>
              </div>
              <span className={`watch-page__badge ${match.status === "live" ? "is-live" : ""}`}>
                {match.status}
              </span>
            </div>

            <div className="watch-page__teams">
              <TeamIdentity team={match.team1} />
              <span>vs</span>
              <TeamIdentity team={match.team2} />
            </div>

            <div className="watch-page__details">
              <div>
                <span>Match type</span>
                <strong>{match.match_type}</strong>
              </div>
              <div>
                <span>Venue</span>
                <strong>{match.venue}</strong>
              </div>
              <div>
                <span>Score</span>
                <strong>{match.score || "Coverage available"}</strong>
              </div>
            </div>

            <p className="watch-page__summary">
              {match.live_score || match.summary || "Live coverage available now."}
            </p>

            {streamOptions.length > 1 ? (
              <button
                type="button"
                className="watch-page__fallback"
                onClick={() => {
                  setFallbackIndex((current) =>
                    current + 1 >= streamOptions.length ? 0 : current + 1
                  );
                }}
              >
                Stream not working? Click here
              </button>
            ) : null}
          </div>
        </div>
      </section>

      <section className="watch-page__sources">
        <div className="section-head">
          <h2>Available Streams</h2>
        </div>
        <StreamSwitcher streams={streamOptions} title={`${match.title} sources`} />
      </section>
    </main>
  );
}

export default MatchPage;
