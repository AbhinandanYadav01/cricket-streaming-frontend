import { Link } from "react-router-dom";
import { navLinks } from "../data";

function toneForSlug(slug) {
  switch (slug) {
    case "live-cricket":
      return "blue";
    case "football":
      return "orange";
    case "nba":
      return "blue";
    case "wwe":
      return "red";
    case "ufc":
      return "red";
    case "tennis":
      return "blue";
    case "highlights":
      return "orange";
    case "schedules":
      return "blue";
    default:
      return "blue";
  }
}

function iconForSlug(slug) {
  switch (slug) {
    case "wwe":
    case "ufc":
      return "bolt";
    case "schedules":
      return "calendar";
    case "highlights":
      return "spark";
    default:
      return "play";
  }
}

function Icon({ name }) {
  if (name === "calendar") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          fill="currentColor"
          d="M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1.5A2.5 2.5 0 0 1 22 6.5v13A2.5 2.5 0 0 1 19.5 22h-15A2.5 2.5 0 0 1 2 19.5v-13A2.5 2.5 0 0 1 4.5 4H6V3a1 1 0 0 1 1-1Zm13 8H4v9.5c0 .276.224.5.5.5h15c.276 0 .5-.224.5-.5V10ZM19.5 6h-15a.5.5 0 0 0-.5.5V8h16V6.5a.5.5 0 0 0-.5-.5Z"
        />
      </svg>
    );
  }

  if (name === "bolt") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          fill="currentColor"
          d="M13 2a1 1 0 0 1 .93 1.37L12.2 8H18a1 1 0 0 1 .78 1.63l-8 10A1 1 0 0 1 9 19l1.8-5H6a1 1 0 0 1-.78-1.63l7-9A1 1 0 0 1 13 2Z"
        />
      </svg>
    );
  }

  if (name === "spark") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          fill="currentColor"
          d="M12 2a1 1 0 0 1 .95.68l1.62 4.86 4.86 1.62a1 1 0 0 1 0 1.9l-4.86 1.62-1.62 4.86a1 1 0 0 1-1.9 0l-1.62-4.86-4.86-1.62a1 1 0 0 1 0-1.9l4.86-1.62 1.62-4.86A1 1 0 0 1 12 2Z"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M9.25 7.2a1.5 1.5 0 0 1 2.32-1.26l7 4.8a1.5 1.5 0 0 1 0 2.52l-7 4.8a1.5 1.5 0 0 1-2.32-1.26V7.2Z"
      />
    </svg>
  );
}

function HomeHeroQuickLinks() {
  const links = navLinks.map((item) => ({
    key: item.slug,
    label: `Watch ${item.label}`,
    to: item.slug === "live-cricket" ? "/cricket" : `/category/${item.slug}`,
    tone: toneForSlug(item.slug),
    icon: iconForSlug(item.slug),
  }));

  return (
    <div className="portal-hero__quicklinks" aria-label="Watch categories">
      {links.map((item) => (
        <Link
          key={item.key}
          className={`hero-quicklink hero-quicklink--${item.tone}`}
          to={item.to}
        >
          <Icon name={item.icon} />
          <span>{item.label}</span>
        </Link>
      ))}
    </div>
  );
}

export default HomeHeroQuickLinks;

