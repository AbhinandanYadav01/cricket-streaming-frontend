import { useEffect, useMemo, useState } from "react";
import MatchCard from "../components/MatchCard";
import HomeHeroQuickLinks from "../components/HomeHeroQuickLinks";
import { apiRequest } from "../lib/api";

function HomePage() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadMatches() {
      try {
        setLoading(true);
        const data = await apiRequest("/api/matches");

        if (!cancelled) {
          setMatches(data.matches || []);
          setError("");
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

    loadMatches();

    return () => {
      cancelled = true;
    };
  }, []);

  const liveMatches = useMemo(
    () => matches.filter((match) => match.status === "live"),
    [matches]
  );
  const upcomingMatches = useMemo(
    () => matches.filter((match) => match.status === "upcoming"),
    [matches]
  );

  return (
    <main id="content" className="layout cricket-page">
      <section className="portal-hero portal-hero--api">
        <div className="portal-hero__copy">
          <span className="portal-hero__eyebrow">Live cricket streaming platform</span>
          <h1>
            Watch <span>Cricket</span> Live With Fast Match Access
          </h1>
          <p>
            Follow live and upcoming cricket coverage with instant watch pages,
            backup stream switching, and a cleaner dark match-day experience.
          </p>
          <HomeHeroQuickLinks />
          <div className="portal-hero__stats">
            <div className="portal-hero__stat">
              <strong>{liveMatches.length}</strong>
              <span>Live now</span>
            </div>
            <div className="portal-hero__stat">
              <strong>{upcomingMatches.length}</strong>
              <span>Upcoming</span>
            </div>
            <div className="portal-hero__stat">
              <strong>{matches.length}</strong>
              <span>Total listed</span>
            </div>
          </div>
        </div>
      </section>

      {error ? <p className="api-state api-state--error">{error}</p> : null}
      {loading ? <p className="api-state">Loading matches…</p> : null}

      <section className="api-home-section">
        <div className="section-head">
          <h2>LIVE NOW</h2>
        </div>

        <div className="api-matches-grid">
          {liveMatches.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}
          {!loading && liveMatches.length === 0 ? (
            <p className="api-state">No live matches right now.</p>
          ) : null}
        </div>
      </section>

      <section className="api-home-section">
        <div className="section-head">
          <h2>Upcoming Matches</h2>
        </div>

        <div className="api-matches-grid">
          {upcomingMatches.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}
          {!loading && upcomingMatches.length === 0 ? (
            <p className="api-state">No upcoming matches scheduled.</p>
          ) : null}
        </div>
      </section>
    </main>
  );
}

export default HomePage;
