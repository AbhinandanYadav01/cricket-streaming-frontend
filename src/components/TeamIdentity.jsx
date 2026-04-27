import { useEffect, useState } from "react";
import westIndiesCrest from "../assets/west-indies-crest.svg";
import delhiLogo from "../assets/team-logos/delhi.svg";
import gujaratLogo from "../assets/team-logos/gujarat.svg";
import hyderabadLogo from "../assets/team-logos/hyderabad.svg";
import karachiLogo from "../assets/team-logos/karachi.svg";
import kolkataLogo from "../assets/team-logos/kolkata.svg";
import lahoreLogo from "../assets/team-logos/lahore.svg";
import lucknowLogo from "../assets/team-logos/lucknow.svg";
import punjabLogo from "../assets/team-logos/punjab.svg";
import rajasthanLogo from "../assets/team-logos/rajasthan.svg";
import bengaluruLogo from "../assets/team-logos/bengaluru.svg";
import sydneyLogo from "../assets/team-logos/sydney.svg";

function ChennaiLogo() {
  return (
    <svg className="team-identity__inline-logo" viewBox="0 0 160 160" role="img" aria-label="Chennai Super Kings logo">
      <defs>
        <linearGradient id="cskBlueInline" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#33b7ff" />
          <stop offset="100%" stopColor="#1b3f9b" />
        </linearGradient>
      </defs>
      <rect width="160" height="160" rx="80" fill="#ffffff" />
      <g fill="none" stroke="#f36c13" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 82c12-24 27-40 47-51 15-8 33-12 52-10-12 3-21 8-31 16 11-1 22 0 34 6-12 1-22 4-30 10 12 1 24 5 37 14-13-2-24-2-34 1 8 4 15 10 23 20-12-6-23-9-34-10-7 0-13 1-21 5" />
        <path d="M25 88c5-23 13-42 25-56-12 6-21 15-28 28-4 8-6 18-6 28" />
        <path d="M14 79c6-8 12-13 20-16" />
        <path d="M24 75c10 2 17 1 24-4" />
        <path d="M31 93c8-5 15-7 22-6" />
        <path d="M25 107c7-8 14-14 22-17" />
        <path d="M44 50c11-5 22-7 34-6" />
        <path d="M53 39c8-5 18-8 29-8" />
        <path d="M67 31c9-5 20-8 34-8" />
        <path d="M81 27c10-3 22-5 36-3" />
        <path d="M96 27c9-2 19-2 30 0" />
        <path d="M106 31c10 0 19 2 28 6" />
        <path d="M115 37c10 2 18 6 27 12" />
        <path d="M122 46c11 4 19 9 26 17" />
        <path d="M126 57c10 5 17 11 22 19" />
        <path d="M124 70c8 6 14 12 18 20" />
        <path d="M117 82c9 6 15 14 20 24" />
        <path d="M26 83c8 7 13 15 16 24" />
        <path d="M32 104c6 7 10 15 11 24" />
        <path d="M40 120c4 7 6 14 7 22" />
        <path d="M17 80c10-5 19-9 28-10 8-1 15 0 22 3" />
        <path d="M16 80c1 7 4 14 10 20" />
        <path d="M45 80c2 8 1 18-2 29" />
        <path d="M38 99c7 1 13 4 18 8" />
      </g>
      <g fill="#f36c13">
        <path d="M14 79c2-3 5-5 9-5 3 0 5 2 5 5 0 3-3 5-7 5-3 0-5-2-7-5z" />
        <path d="M26 79c3-2 6-3 9-3 3 0 5 2 5 4 0 3-2 4-6 4-3 0-5-1-8-5z" />
        <path d="M26 114c4-8 9-14 15-19-1 9-3 17-8 24z" />
        <path d="M34 127c3-8 7-14 13-20 0 8-2 15-6 22z" />
      </g>
      <g fill="#1f4ea7">
        <circle cx="86" cy="52" r="2" />
        <circle cx="80" cy="56" r="2" />
        <circle cx="92" cy="56" r="2" />
        <circle cx="76" cy="61" r="2" />
        <circle cx="96" cy="61" r="2" />
        <path d="M86 45l3 7h-6z" />
        <text x="94" y="72" fontFamily="Georgia, serif" fontSize="15" fontWeight="700" textAnchor="middle">CHENNAI</text>
        <text x="94" y="95" fontFamily="Georgia, serif" fontSize="28" fontWeight="700" textAnchor="middle" fill="url(#cskBlueInline)">SUPER</text>
        <text x="94" y="122" fontFamily="Georgia, serif" fontSize="32" fontWeight="700" textAnchor="middle" fill="url(#cskBlueInline)">KINGS</text>
      </g>
    </svg>
  );
}

const FLAG_TEAMS = {
  RSA: { src: "https://flagcdn.com/w40/za.png", label: "South Africa" },
  RSAW: { src: "https://flagcdn.com/w40/za.png", label: "South Africa Women" },
  NZ: { src: "https://flagcdn.com/w40/nz.png", label: "New Zealand" },
  NZW: { src: "https://flagcdn.com/w40/nz.png", label: "New Zealand Women" },
  AUSW: { src: "https://flagcdn.com/w40/au.png", label: "Australia Women" },
  WIW: { src: westIndiesCrest, label: "West Indies Women" },
  India: { src: "https://flagcdn.com/w40/in.png", label: "India" },
  Australia: { src: "https://flagcdn.com/w40/au.png", label: "Australia" },
  Pakistan: { src: "https://flagcdn.com/w40/pk.png", label: "Pakistan" },
  "Sri Lanka": { src: "https://flagcdn.com/w40/lk.png", label: "Sri Lanka" },
  England: { src: "https://flagcdn.com/w40/gb-eng.png", label: "England" },
  "South Africa": { src: "https://flagcdn.com/w40/za.png", label: "South Africa" },
  "New Zealand": { src: "https://flagcdn.com/w40/nz.png", label: "New Zealand" },
  "West Indies": { src: westIndiesCrest, label: "West Indies" },
};

const IPL_LOGO_TEAMS = {
  Mumbai: { src: "https://en.wikipedia.org/wiki/Special:FilePath/Mumbai%20Indians%20Logo.svg", label: "Mumbai" },
  Chennai: { component: ChennaiLogo, label: "Chennai" },
  Bengaluru: { src: bengaluruLogo, label: "Bengaluru" },
  Kolkata: { src: kolkataLogo, label: "Kolkata" },
  Hyderabad: { src: hyderabadLogo, label: "Hyderabad" },
  Rajasthan: { src: rajasthanLogo, label: "Rajasthan" },
  Delhi: { src: delhiLogo, label: "Delhi" },
  Gujarat: { src: gujaratLogo, label: "Gujarat" },
  Lucknow: { src: lucknowLogo, label: "Lucknow" },
  Punjab: { src: punjabLogo, label: "Punjab" },
};

const LEAGUE_LOGO_TEAMS = {
  Lahore: { src: lahoreLogo, label: "Lahore" },
  Karachi: { src: karachiLogo, label: "Karachi" },
  Peshawar: { src: "https://en.wikipedia.org/wiki/Special:FilePath/Peshawar%20Zalmi%20logo.png", label: "Peshawar" },
  Multan: { src: "https://en.wikipedia.org/wiki/Special:FilePath/Multan%20Sultans%20logo.png", label: "Multan" },
  Islamabad: { src: "https://en.wikipedia.org/wiki/Special:FilePath/Islamabad%20United%20logo.png", label: "Islamabad" },
  Quetta: { src: "https://en.wikipedia.org/wiki/Special:FilePath/Quetta%20Gladiators%20logo.png", label: "Quetta" },
  Perth: { src: "https://en.wikipedia.org/wiki/Special:FilePath/Perth%20Scorchers%20logo.svg", label: "Perth" },
  Sydney: { src: sydneyLogo, label: "Sydney" },
  Melbourne: { src: "https://en.wikipedia.org/wiki/Special:FilePath/Melbourne%20Stars%20logo.svg", label: "Melbourne" },
  Adelaide: { src: "https://en.wikipedia.org/wiki/Special:FilePath/Adelaide%20Strikers%20logo.svg", label: "Adelaide" },
  Hobart: { src: "https://en.wikipedia.org/wiki/Special:FilePath/Hobart%20Hurricanes%20logo.svg", label: "Hobart" },
  Brisbane: { src: "https://en.wikipedia.org/wiki/Special:FilePath/Brisbane%20Heat%20logo.svg", label: "Brisbane" },
  Oval: { src: "https://en.wikipedia.org/wiki/Special:FilePath/Oval%20Invincibles%20logo.png", label: "Oval" },
  Invincibles: { src: "https://en.wikipedia.org/wiki/Special:FilePath/Oval%20Invincibles%20logo.png", label: "Invincibles" },
  Trent: { src: "https://en.wikipedia.org/wiki/Special:FilePath/Trent%20Rockets%20logo.png", label: "Trent" },
  Fire: { src: "https://en.wikipedia.org/wiki/Special:FilePath/Welsh%20Fire%20logo.png", label: "Fire" },
  Phoenix: { src: "https://en.wikipedia.org/wiki/Special:FilePath/Birmingham%20Phoenix%20logo.png", label: "Phoenix" },
  Rockets: { src: "https://en.wikipedia.org/wiki/Special:FilePath/Trent%20Rockets%20logo.png", label: "Rockets" },
  UP: { src: "https://en.wikipedia.org/wiki/Special:FilePath/UP%20Warriorz.svg", label: "UP" },
};

const BADGE_TEAMS = {
  BOR: { short: "BO", label: "Boland", background: "linear-gradient(135deg, #5b3df1, #3c2ca7)" },
  KNG: { short: "KN", label: "Knights", background: "linear-gradient(135deg, #0f172a, #475569)" },
  INDCAP: { short: "IC", label: "India Capitals", background: "linear-gradient(135deg, #0d6efd, #103f91)" },
  RRP: { short: "RR", label: "Rajasthan Royals", background: "linear-gradient(135deg, #ff4fb3, #5d2f88)" },
  Lahore: { short: "LQ", label: "Lahore", background: "linear-gradient(135deg, #0f5132, #95d5b2)" },
  Karachi: { short: "KK", label: "Karachi", background: "linear-gradient(135deg, #102a63, #1eb2ff)" },
  Peshawar: { short: "PZ", label: "Peshawar", background: "linear-gradient(135deg, #ffd166, #ef476f)" },
  Multan: { short: "MS", label: "Multan", background: "linear-gradient(135deg, #24c6dc, #514a9d)" },
  Islamabad: { short: "IU", label: "Islamabad", background: "linear-gradient(135deg, #c1121f, #111111)" },
  Quetta: { short: "QG", label: "Quetta", background: "linear-gradient(135deg, #7b2cbf, #240046)" },
  Perth: { short: "PS", label: "Perth", background: "linear-gradient(135deg, #f8c300, #111111)" },
  Sydney: { short: "SS", label: "Sydney", background: "linear-gradient(135deg, #12b0ff, #1d3557)" },
  Melbourne: { short: "MS", label: "Melbourne", background: "linear-gradient(135deg, #17a2b8, #3a0ca3)" },
  Adelaide: { short: "AS", label: "Adelaide", background: "linear-gradient(135deg, #1d3557, #4cc9f0)" },
  Hobart: { short: "HH", label: "Hobart", background: "linear-gradient(135deg, #7b2cbf, #00b4d8)" },
  Brisbane: { short: "BH", label: "Brisbane", background: "linear-gradient(135deg, #00a86b, #1f6f8b)" },
  Oval: { short: "OI", label: "Oval", background: "linear-gradient(135deg, #9d4edd, #5a189a)" },
  Invincibles: { short: "INV", label: "Invincibles", background: "linear-gradient(135deg, #ffbe0b, #fb5607)" },
  Trent: { short: "TR", label: "Trent", background: "linear-gradient(135deg, #00b4d8, #0077b6)" },
  Fire: { short: "FIR", label: "Fire", background: "linear-gradient(135deg, #ef233c, #f77f00)" },
  Phoenix: { short: "PHX", label: "Phoenix", background: "linear-gradient(135deg, #e63946, #ffb703)" },
  Rockets: { short: "ROC", label: "Rockets", background: "linear-gradient(135deg, #14213d, #4361ee)" },
  UP: { short: "UPW", label: "UP", background: "linear-gradient(135deg, #7c3aed, #ec4899)" },
};

function getTeamVisual(team) {
  const normalizedTeam = team.trim();

  return FLAG_TEAMS[normalizedTeam] ||
    IPL_LOGO_TEAMS[normalizedTeam] ||
    LEAGUE_LOGO_TEAMS[normalizedTeam] ||
    BADGE_TEAMS[normalizedTeam] || {
    short: normalizedTeam.slice(0, 3).toUpperCase(),
    label: normalizedTeam,
    background: "linear-gradient(135deg, #243b55, #141e30)",
  };
}

function TeamIdentity({ team, compact = false, stacked = false, logoSrc = "", label = "" }) {
  const visual = getTeamVisual(team);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [team, logoSrc]);

  const resolvedLabel = String(label || "").trim() || visual.label;
  const resolvedLogoSrc = String(logoSrc || "").trim() || ("src" in visual ? visual.src : "");

  return (
    <span
      className={[
        "team-identity",
        compact ? "team-identity--compact" : "",
        stacked ? "team-identity--stacked" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {"component" in visual ? (
        <visual.component />
      ) : resolvedLogoSrc && !imageFailed ? (
        <img
          className="team-identity__flag"
          src={resolvedLogoSrc}
          alt={`${resolvedLabel} logo`}
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <span className="team-identity__badge" style={{ background: visual.background }}>
          {visual.short}
        </span>
      )}
      <span className="team-identity__name">{resolvedLabel}</span>
    </span>
  );
}

export default TeamIdentity;
