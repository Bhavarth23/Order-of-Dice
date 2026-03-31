import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { clearToken, clearUser, getToken, getUser, StoredUser } from "../lib/storage";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Events", to: "/events" },
  { label: "Games", to: "/games" },
  { label: "Community", to: "/community" },
  { label: "Booking", to: "/booking" }
];

const Layout = ({ children }: { children: ReactNode }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState<StoredUser | null>(() => getUser());
  const [token, setToken] = useState<string | null>(() => getToken());

  useEffect(() => {
    const syncAuth = () => {
      setUser(getUser());
      setToken(getToken());
    };

    syncAuth();
    window.addEventListener("storage", syncAuth);
    window.addEventListener("auth-updated", syncAuth as EventListener);

    return () => {
      window.removeEventListener("storage", syncAuth);
      window.removeEventListener("auth-updated", syncAuth as EventListener);
    };
  }, []);

  const welcomeLabel = user?.role === "admin" ? "Welcome Admin" : user?.name ? `Welcome ${user.name}` : "";
  const isSignedIn = Boolean(token && user);

  const handleSignOut = () => {
    clearToken();
    clearUser();
    setUser(null);
    setToken(null);
  };

  return (
    <div className="min-h-screen text-white board-field">
      <header className="sticky top-0 z-50 border-b border-white/10 nav-frame backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-ember/40 bg-ember/10 p-1 shadow-[0_0_18px_rgba(215,162,58,0.25)]">
              <img src="/logo.svg" alt="Order of Dice" className="h-full w-full object-contain" />
            </div>
            <p className="font-display text-lg tracking-wide">Order of Dice</p>
          </div>
          <nav className="hidden flex-1 items-center justify-center gap-6 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link ${isActive ? "active text-emberSoft" : ""}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="hidden shrink-0 items-center gap-4 md:flex">
            {welcomeLabel && <span className="text-xs text-emberSoft">{welcomeLabel}</span>}
            {isSignedIn ? (
              <button className="btn-secondary text-sm" type="button" onClick={handleSignOut}>
                Sign Out
              </button>
            ) : (
              <NavLink className="btn-secondary text-sm" to="/auth">
                Sign In
              </NavLink>
            )}
            <NavLink className="btn-primary text-sm" to="/booking">
              Book a Game Night
            </NavLink>
          </div>
          <button
            className="flex items-center justify-center rounded-full border border-white/10 bg-obsidian/70 px-3 py-2 text-xs text-slate-200 lg:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            type="button"
          >
            Menu
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-white/10 bg-ink/95 px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-3 text-sm text-slate-200">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) => `nav-link ${isActive ? "active text-emberSoft" : ""}`}
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink className="nav-link" to="/cafes" onClick={() => setMenuOpen(false)}>
                Cafes
              </NavLink>
              <NavLink className="nav-link" to="/contact" onClick={() => setMenuOpen(false)}>
                Contact
              </NavLink>
              <NavLink className="nav-link" to="/admin" onClick={() => setMenuOpen(false)}>
                Admin
              </NavLink>
              {welcomeLabel && <span className="text-xs text-emberSoft">{welcomeLabel}</span>}
              <div className="mt-2 flex flex-col gap-3">
                {isSignedIn ? (
                  <button className="btn-secondary text-sm" type="button" onClick={handleSignOut}>
                    Sign Out
                  </button>
                ) : (
                  <NavLink className="btn-secondary text-sm" to="/auth" onClick={() => setMenuOpen(false)}>
                    Sign In
                  </NavLink>
                )}
                <NavLink className="btn-primary text-sm" to="/booking" onClick={() => setMenuOpen(false)}>
                  Book a Game Night
                </NavLink>
              </div>
            </div>
          </div>
        )}
      </header>

      <main>{children}</main>

      <footer className="border-t border-white/10 footer-frame">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-2xl border border-ember/40 bg-ember/10 p-2 shadow-[0_0_20px_rgba(215,162,58,0.25)]">
                <img src="/logo.svg" alt="Order of Dice" className="h-full w-full object-contain" />
              </div>
              <p className="font-display text-lg">Order of Dice</p>
            </div>
            <p className="text-sm text-slate-300">
              A mysterious guild of tabletop enthusiasts gathering in Indore's best cafes.
            </p>
            <div className="token-row">
              <span className="token">D6</span>
              <span className="token">Meeple</span>
              <span className="token">Quest</span>
            </div>
          </div>
          <div className="space-y-4">
            <p className="font-display text-sm uppercase tracking-[0.2em] text-emberSoft">
              Guild Signals
            </p>
            <p className="text-sm text-slate-300">
              Weekly drops, new games, and secret gatherings.
            </p>
            <div className="flex flex-col gap-3">
              <input
                className="w-full rounded-full border border-white/10 bg-obsidian/70 px-4 py-2 text-sm text-white"
                placeholder="your@email.com"
              />
              <button className="btn-primary text-sm" type="button">
                Join the Dispatch
              </button>
            </div>
          </div>
          <div className="space-y-4">
            <p className="font-display text-sm uppercase tracking-[0.2em] text-emberSoft">
              Quick Links
            </p>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <NavLink className="nav-link" to="/events">
                  Upcoming Events
                </NavLink>
              </li>
              <li>
                <NavLink className="nav-link" to="/games">
                  Game Library
                </NavLink>
              </li>
              <li>
                <NavLink className="nav-link" to="/cafes">
                  Partner Cafes
                </NavLink>
              </li>
              <li>
                <NavLink className="nav-link" to="/contact">
                  Contact the Order
                </NavLink>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <p className="font-display text-sm uppercase tracking-[0.2em] text-emberSoft">
              Visit Us
            </p>
            <div className="space-y-2 text-sm text-slate-300">
              <p>Indore, Madhya Pradesh</p>
              <p>Email: hello@orderofdice.in</p>
              <p>Phone: +91 98765 43210</p>
              <p>Instagram: @orderofdice</p>
            </div>
            <div className="quest-badge">Admin Console</div>
          </div>
        </div>
        <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
          © 2026 Order of Dice. Roll the Dice. Enter the Order.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
