import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import TeamIdentity from "../components/TeamIdentity";
import { apiRequest } from "../lib/api";

function parseBracketTeam(value) {
  const raw = String(value || "").trim();
  if (!raw) {
    return { long: "", short: "" };
  }

  const match = raw.match(/^(.*?)\s*\[([^\]]+)\]\s*$/);
  if (!match) {
    return { long: raw, short: raw.split(" ").slice(0, 1).join("").slice(0, 3).toUpperCase() };
  }

  return {
    long: match[1].trim(),
    short: match[2].trim(),
  };
}

function formatStartsIn(startTime) {
  const startMs = startTime ? new Date(startTime).getTime() : Number.NaN;
  if (!Number.isFinite(startMs)) return "";

  const diffMs = startMs - Date.now();
  if (diffMs <= 0) return "";

  const totalSeconds = Math.floor(diffMs / 1000);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const hours = Math.floor(totalSeconds / 3600) % 24;
  const days = Math.floor(totalSeconds / 86400);

  if (days > 0) return `Starts in: ${days}d ${hours}h`;
  if (hours > 0) return `Starts in: ${hours}h ${minutes}m`;
  if (minutes > 0) return `Starts in: ${minutes}m ${seconds}s`;
  return `Starts in: ${seconds}s`;
}

function formatDateTimeLabel(startTime) {
  const start = startTime ? new Date(startTime) : null;
  if (!start || Number.isNaN(start.getTime())) {
    return { dateLabel: "TBD", timeLabel: "TBD" };
  }

  return {
    dateLabel: start.toLocaleDateString(undefined, {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }),
    timeLabel: start.toLocaleTimeString(undefined, {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
}

function CricketPage() {
  const [matches, setMatches] = useState([]);
  const [liveScores, setLiveScores] = useState([]);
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

    async function loadLiveScores() {
      try {
        const data = await apiRequest("/api/live-scores", { timeoutMs: 12000 });
        if (!cancelled) {
          setLiveScores(data.matches || []);
        }
      } catch {
        if (!cancelled) {
          setLiveScores([]);
        }
      }
    }

    loadMatches();
    loadLiveScores();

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

  const externalScoreCards = useMemo(() => {
    if (!Array.isArray(liveScores) || liveScores.length === 0) {
      return [];
    }

    return liveScores
      .filter((item) => String(item.ms || "").toLowerCase() === "live")
      .slice(0, 5)
      .map((item) => {
        const team1 = parseBracketTeam(item.t1);
        const team2 = parseBracketTeam(item.t2);

        return {
          key: item.id || `${item.t1}-${item.t2}-${item.dateTimeGMT}`,
          matchType: String(item.matchType || "").toUpperCase() || "LIVE",
          title: `${team1.long || item.t1} vs ${team2.long || item.t2}`,
          team1,
          team2,
          t1s: item.t1s || "--",
          t2s: item.t2s || "--",
          t1img: item.t1img || "",
          t2img: item.t2img || "",
          statusText: item.status || "Live coverage available.",
        };
      });
  }, [liveScores]);

  const liveShowcase = liveMatches.slice(0, 2);
  const upcomingShowcase = upcomingMatches.slice(0, 12);

  return (
    <main id="content" className="layout cricket-page cricket-page--pro">
      <section className="score-section">
        <div className="section-head">
          <h2>Live Scores</h2>
        </div>

        <div className="scores-grid">
          {(externalScoreCards.length ? externalScoreCards : liveMatches).map((match) => (
            <article
              key={match.key || match.id || match.slug || match.title}
              className="score-card score-card--pro"
            >
              <div className="score-card__top">
                <div className="score-card__title">
                  <h3>{match.series || match.match_type || match.matchType || "Live match"}</h3>
                  <p className="score-card__subtitle">{match.title}</p>
                </div>
                <span className="score-card__meta">{match.match_type || match.matchType}</span>
              </div>

              <div className="score-card__status">
                <span className="score-badge score-badge--live">Live</span>
              </div>

              <div className="score-card__teams">
                <div className="score-card__team">
                  <div className="score-card__team-name">
                    <TeamIdentity
                      team={match.team1?.long || match.team1}
                      label={match.team1?.long || match.team1}
                      logoSrc={match.t1img || ""}
                      compact
                    />
                  </div>
                  <span className="score-card__score">
                    {match.t1s || match.score || "--"}
                  </span>
                </div>
                <div className="score-card__team">
                  <div className="score-card__team-name">
                    <TeamIdentity
                      team={match.team2?.long || match.team2}
                      label={match.team2?.long || match.team2}
                      logoSrc={match.t2img || ""}
                      compact
                    />
                  </div>
                  <span className="score-card__score">
                    {match.t2s || match.score2 || "--"}
                  </span>
                </div>
              </div>

              <p className="score-card__note">
                {match.statusText || match.live_score || match.summary || "Live coverage available."}
              </p>

              <div className="score-card__bar" aria-hidden="true" />
            </article>
          ))}
          {!loading && liveMatches.length === 0 && externalScoreCards.length === 0 ? (
            <p className="api-state">No live scores right now.</p>
          ) : null}
        </div>
      </section>

      {error ? <p className="api-state api-state--error">{error}</p> : null}
      {loading ? <p className="api-state">Loading live coverage…</p> : null}

      <section className="ad-slot" aria-label="Advertisement">
        <div className="ad-slot__card">
          <span className="ad-slot__tag">Ad</span>
          <strong>Banner Space</strong>
          <span>Place your sponsor image here</span>
        </div>
      </section>

      <section className="live-matches-section">
        <div className="section-head">
          <h2>Live Matches</h2>
          <a className="section-head__link" href="#upcoming">
            View All ›
          </a>
        </div>

        <div className="live-showcase-grid">
          {liveShowcase.map((match, index) => {
            const cover =
              index % 2 === 0
                ? "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1600&q=80"
                : "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1600&q=80";

            return (
              <Link
                key={match.id || match.slug || match.title || index}
                to={`/match/${match.slug}`}
                className="showcase-card"
                style={{ "--cover-url": `url(${cover})` }}
              >
                <div className="showcase-card__image">
                  <span className="live-pill">LIVE</span>
                  <div className="play-badge" aria-hidden="true">
                    ▶
                  </div>
                </div>
                <div className="showcase-card__body">
                  <div className="showcase-card__meta">
                    <span>{match.series || match.match_type || "Cricket"}</span>
                    <strong className="showcase-card__status">{match.status}</strong>
                  </div>
                  <div className="showcase-card__teams">
                    <TeamIdentity team={match.team1} compact />
                    <span>vs</span>
                    <TeamIdentity team={match.team2} compact />
                  </div>
                  <p className="showcase-card__title">{match.title}</p>
                </div>
              </Link>
            );
          })}

          {!loading && liveShowcase.length === 0 ? (
            <div className="showcase-card showcase-card--empty">
              <div className="showcase-card__body">
                <p className="api-state">No live matches right now.</p>
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <section className="upcoming-section" id="upcoming">
        <div className="section-head">
          <h2>Upcoming Cricket</h2>
          <a className="section-head__link" href="#content">
            View All ›
          </a>
        </div>

        <div className="upcoming-grid upcoming-grid--pro">
          {upcomingShowcase.map((match, index) => {
            const { dateLabel, timeLabel } = formatDateTimeLabel(match.start_time);
            const startsIn = formatStartsIn(match.start_time);

            return (
              <article key={match.id || match.title || index} className="upcoming-card upcoming-card--pro">
                <div className="upcoming-card__top">
                  <h3>{match.series || match.match_type || "Upcoming match"}</h3>
                  <div className="upcoming-card__top-right">
                    <span>Upcoming</span>
                    <span className="upcoming-card__bell" aria-hidden="true">
                      🔔
                    </span>
                  </div>
                </div>

                <div className="upcoming-card__match-title">{match.title}</div>

                <div className="upcoming-card__teams upcoming-card__teams--pro">
                  <TeamIdentity team={match.team1} stacked />
                  <strong>VS</strong>
                  <TeamIdentity team={match.team2 || `Match ${index + 1}`} stacked />
                </div>

                <div className="upcoming-card__meta upcoming-card__meta--pro">
                  <span>{dateLabel}</span>
                  <span>{timeLabel}</span>
                </div>

                {startsIn ? <p className="upcoming-card__countdown">{startsIn}</p> : null}
              </article>
            );
          })}

          {!loading && upcomingMatches.length === 0 ? (
            <p className="api-state">No upcoming matches scheduled.</p>
          ) : null}
        </div>
      </section>

      <section className="ad-slot ad-slot--stacked" aria-label="Advertisement">
        <div className="ad-slot__card ad-slot__card--tall">
          <span className="ad-slot__tag">Ad</span>
          <strong>Square Space</strong>
          <span>Place your vertical creative here</span>
        </div>
      </section>
    </main>
  );
}

export default CricketPage;
