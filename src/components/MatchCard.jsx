import { Link } from "react-router-dom";
import TeamIdentity from "./TeamIdentity";

function formatStartTime(value) {
  try {
    return new Date(value).toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    });
  } catch {
    return value;
  }
}

function MatchCard({ match }) {
  const live = match.status === "live";

  return (
    <article className="api-match-card">
      <div className="api-match-card__head">
        <span className={`api-status-badge ${live ? "is-live" : "is-upcoming"}`}>
          <span className="api-status-badge__dot" />
          {live ? "LIVE NOW" : formatStartTime(match.start_time)}
        </span>
        <span className="api-match-card__type">{match.match_type}</span>
      </div>

      <div className="api-match-card__teams">
        <div className="api-match-card__team">
          <TeamIdentity team={match.team1} />
        </div>
        <span className="api-match-card__versus">vs</span>
        <div className="api-match-card__team">
          <TeamIdentity team={match.team2} />
        </div>
      </div>

      <div className="api-match-card__body">
        <h3>{match.title}</h3>
        <p>{match.venue}</p>
        <span>{match.live_score || match.summary || "Coverage available"}</span>
      </div>

      <Link to={`/match/${match.slug}`} className="api-match-card__action">
        Watch Now
      </Link>
    </article>
  );
}

export default MatchCard;
