import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { footerColumns } from "../data";
import { useAuth } from "../context/AuthContext";
import AuthModal from "./AuthModal";

function Layout() {
  const { user, isAuthenticated, logout, loading, booting } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");

  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink to="/" className="brand-block">
          <span className="brand-mark">CW</span>
          <div className="brand-block__text">
            <h1 className="topbar__brand">CricWave</h1>
          </div>
        </NavLink>

        <div className="topbar__tools">
          <nav className="topbar__nav topbar__nav--primary">
            <NavLink
              to="/"
              end
              className={({ isActive }) => (isActive ? "active" : undefined)}
            >
              Home
            </NavLink>
            <NavLink
              to="/cricket"
              className={({ isActive }) => (isActive ? "active" : undefined)}
            >
              Cricket
            </NavLink>
            <NavLink
              to="/category/football"
              className={({ isActive }) => (isActive ? "active" : undefined)}
            >
              Football
            </NavLink>
            <NavLink
              to="/category/nba"
              className={({ isActive }) => (isActive ? "active" : undefined)}
            >
              Basketball
            </NavLink>
            <NavLink
              to="/category/highlights"
              className={({ isActive }) => (isActive ? "active" : undefined)}
            >
              Baseball
            </NavLink>
            <NavLink
              to="/category/tennis"
              className={({ isActive }) => (isActive ? "active" : undefined)}
            >
              Hockey
            </NavLink>
            <NavLink
              to="/category/highlights"
              className={({ isActive }) => (isActive ? "active" : undefined)}
            >
              Highlights
            </NavLink>
          </nav>
          <div className="header-actions">
            {isAuthenticated ? (
              <div className="header-user">
                <div className="header-user__meta">
                  <span className="header-user__label">Signed in</span>
                  <strong>{user?.name}</strong>
                </div>
                <button
                  type="button"
                  className="header-button"
                  onClick={logout}
                  disabled={loading}
                >
                  {loading ? "Signing out..." : "Sign Out"}
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="header-button"
                onClick={() => {
                  setAuthMode("login");
                  setAuthOpen(true);
                }}
                disabled={booting}
              >
                {booting ? "Loading..." : "Sign In"}
              </button>
            )}
          </div>
        </div>
      </header>

      <Outlet />

      <footer className="site-footer">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <div className="site-footer__brand-row">
              <span className="brand-mark">CW</span>
              <div>
                <p className="section-label">Live sports platform</p>
                <h3>CricWave</h3>
              </div>
            </div>
            <p className="site-footer__description">
              A cleaner live sports frontend for streams, schedules, scorecards,
              and match discovery across cricket and more.
            </p>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title} className="site-footer__column">
              <h4>{column.title}</h4>
              <div className="site-footer__links">
                {column.links.map((link) => (
                  <NavLink key={link.slug} to={`/info/${link.slug}`}>
                    {link.label}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="site-footer__bottom">
          <span>Copyright 2026 CricWave. All rights reserved.</span>
          <span>Built for a faster sports streaming experience.</span>
        </div>
      </footer>

      <AuthModal
        isOpen={authOpen}
        mode={authMode}
        onClose={() => setAuthOpen(false)}
      />
    </div>
  );
}

export default Layout;
