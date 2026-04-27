import { Link, useParams } from "react-router-dom";
import TeamIdentity from "../components/TeamIdentity";
import { channelCards, competitionLinks, liveMatches, navLinks, tvSections } from "../data";

function toTitle(slug) {
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function CategoryPage() {
  const { slug = "" } = useParams();
  const category = navLinks.find((item) => item.slug === slug) || {
    label: toTitle(slug),
    slug,
  };
  const heroStats = [
    `${channelCards.length} channels`,
    `${liveMatches.length} featured matches`,
    `${competitionLinks.length} top events`,
  ];

  return (
    <main id="content" className="layout category-page">
      <section className="category-hero">
        <div className="category-hero__copy">
          <p className="section-label">Category page</p>
          <h2>{category.label}</h2>
          <p>
            A dedicated section for {category.label.toLowerCase()} streams, links,
            match listings, and quick access cards built for faster browsing.
          </p>
          <div className="category-hero__stats">
            {heroStats.map((item) => (
              <span key={`${slug}-${item}`}>{item}</span>
            ))}
          </div>
        </div>
        <div className="category-hero__actions">
          <Link className="category-chip category-chip--primary" to="/">
            Back to home
          </Link>
          <a className="category-chip" href="#category-links">
            Browse links
          </a>
        </div>
      </section>

      <section className="tv-sections" id="category-links">
        {tvSections.map((section) => (
          <div key={`${slug}-${section.title}`} className="tv-section">
            <div className="panel-heading">
              <p className="section-label">{category.label}</p>
              <h3>{section.title}</h3>
            </div>
            <div className="tv-section__grid">
              {section.links.map((link) => (
                <a key={link} href="#content" className="tv-link-card">
                  <span className="tv-link-card__tag">{category.label}</span>
                  <strong>{link}</strong>
                  <small>Open stream page</small>
                </a>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="main-grid">
        <div className="player-column">
          <section className="sidebar-panel">
            <div className="panel-heading">
              <p className="section-label">Featured links</p>
              <h3>{category.label} channels</h3>
            </div>
            <div className="channel-grid">
              {channelCards.map((channel) => (
                <article key={`${slug}-${channel.title}`} className="channel-card">
                  <div className="channel-card__top">
                    <h4>{channel.title}</h4>
                    <span>{channel.tag}</span>
                  </div>
                  <p>{category.label} feed</p>
                  <strong>{channel.detail}</strong>
                </article>
              ))}
            </div>
          </section>
        </div>

        <aside className="sidebar-column">
          <section className="sidebar-panel">
            <div className="panel-heading">
              <p className="section-label">Popular now</p>
              <h3>{category.label} matches</h3>
            </div>
            <div className="match-list">
              {liveMatches.map((match) => (
                <Link key={`${slug}-${match.id}`} to={`/match/${match.slug}`} className="match-card">
                  <div className="match-card__header">
                    <span className="match-card__status">{match.status}</span>
                    <span className="match-card__series">{category.label}</span>
                  </div>
                  <div className="match-card__teams">
                    <TeamIdentity team={match.title.split(" vs ")[0]} compact />
                    <span>vs</span>
                    <TeamIdentity team={match.title.split(" vs ")[1]} compact />
                  </div>
                  <h4>{match.title}</h4>
                  <strong>{match.series}</strong>
                  <p>{match.meta}</p>
                </Link>
              ))}
            </div>
          </section>

          <section className="sidebar-panel">
            <div className="panel-heading">
              <p className="section-label">Explore more</p>
              <h3>Top leagues and events</h3>
            </div>
            <div className="link-stack">
              {competitionLinks.map((item) => (
                <a key={`${slug}-${item}`} href="#content" className="explore-card">
                  <span>{category.label}</span>
                  <strong>{item}</strong>
                </a>
              ))}
            </div>
          </section>
        </aside>
      </section>
    </main>
  );
}

export default CategoryPage;
