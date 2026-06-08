import { Link } from "react-router-dom";
import PickCard from "../components/PickCard";
import { PICKS, RECENT_RESULTS } from "../data/picks";
import { BOOKMAKER_AFFILIATES } from "../data/sports";

const FEATURED_PICKS = PICKS.filter((p) => p.featured).slice(0, 4);

const SPORT_NAV = [
  { id: "nfl", label: "NFL", icon: "🏈", sub: "Football" },
  { id: "soccer", label: "Soccer", icon: "⚽", sub: "Worldwide" },
  { id: "nba", label: "NBA", icon: "🏀", sub: "Basketball" },
  { id: "ufc", label: "UFC/MMA", icon: "🥊", sub: "Combat" },
  { id: "cricket", label: "Cricket", icon: "🏏", sub: "International" },
  { id: "tennis", label: "Tennis", icon: "🎾", sub: "ATP/WTA" },
  { id: "mlb", label: "MLB", icon: "⚾", sub: "Baseball" },
];

const STATS = [
  { value: "68%", label: "Win Rate" },
  { value: "+312", label: "Units Profit" },
  { value: "2,400+", label: "Pro Members" },
  { value: "7 Sports", label: "Covered" },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* ── HERO ───────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden pt-16">
        {/* Background layers */}
        <div className="absolute inset-0 bg-brand-bg" />
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-100" />
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-purple/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 text-center max-w-5xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-brand-purple/10 border border-brand-purple/30 rounded-full px-4 py-1.5 mb-6 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="font-body text-sm text-brand-purple-light font-medium">
              Live Picks Available · 4 New Today
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-white leading-none tracking-widest mb-4 text-glow">
            NEXT<span className="text-brand-purple-light">BET</span>
          </h1>
          <p className="font-display text-xl sm:text-2xl md:text-3xl text-gray-300 tracking-[0.3em] mb-3">
            YOUR EDGE IN EVERY GAME
          </p>
          <p className="font-body text-base md:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10">
            Sharp analytics. Expert picks. Exclusive bookmaker bonuses. We give you the edge the books don't want you to have.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
            <Link to="/picks" className="btn-primary text-base px-8 py-4 animate-pulse-glow">
              View Today's Picks →
            </Link>
            <Link to="/pricing" className="btn-secondary text-base px-8 py-4">
              See Pricing
            </Link>
          </div>

          {/* Stats bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {STATS.map(({ value, label }) => (
              <div
                key={label}
                className="bg-brand-card/80 border border-brand-border rounded-xl px-4 py-3 text-center"
              >
                <p className="font-display text-2xl text-brand-purple-light tracking-wide">{value}</p>
                <p className="font-body text-xs text-gray-500 mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="font-body text-xs text-gray-600 tracking-widest uppercase">Scroll</span>
          <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* ── SPORT NAV ──────────────────────────────────────── */}
      <section className="py-10 px-4 bg-brand-card border-y border-brand-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 md:gap-4">
            {SPORT_NAV.map(({ id, label, icon, sub }) => (
              <Link
                key={id}
                to={`/picks?sport=${id}`}
                className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-brand-border hover:border-brand-purple/50 hover:bg-brand-purple/5 transition-all duration-200 group"
              >
                <span className="text-2xl sm:text-3xl group-hover:scale-110 transition-transform">{icon}</span>
                <span className="font-display text-sm md:text-base text-white tracking-wider">{label}</span>
                <span className="font-body text-xs text-gray-500 hidden sm:block">{sub}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PICKS ─────────────────────────────────── */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-8 gap-4">
            <div>
              <p className="font-body text-xs text-brand-purple-light font-semibold uppercase tracking-widest mb-1">
                Expert Selections
              </p>
              <h2 className="section-title text-white">FEATURED <span className="text-brand-purple-light">PICKS</span></h2>
            </div>
            <Link
              to="/picks"
              className="font-body text-sm text-brand-purple-light hover:text-white transition-colors flex items-center gap-1 whitespace-nowrap"
            >
              View All <span>→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {FEATURED_PICKS.map((pick) => (
              <PickCard key={pick.id} pick={pick} featured />
            ))}
          </div>
        </div>
      </section>

      {/* ── RECENT RESULTS ─────────────────────────────────── */}
      <section className="py-12 px-4 bg-brand-card/40 border-y border-brand-border">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <p className="font-body text-xs text-brand-purple-light font-semibold uppercase tracking-widest mb-2">Transparency</p>
            <h2 className="section-title text-white">RECENT <span className="text-brand-purple-light">RESULTS</span></h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {RECENT_RESULTS.map((r) => (
              <div
                key={r.id}
                className={`card text-center py-4 ${
                  r.result === "WIN"
                    ? "border-green-500/30 bg-green-500/5"
                    : "border-red-500/30 bg-red-500/5"
                }`}
              >
                <span
                  className={`font-display text-2xl tracking-wide ${
                    r.result === "WIN" ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {r.result}
                </span>
                <p className="font-body text-xs text-gray-400 mt-1 leading-tight">{r.teams}</p>
                <p className="font-body text-xs text-gray-500 mt-0.5">{r.odds}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOOKMAKER OFFERS ───────────────────────────────── */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="font-body text-xs text-brand-purple-light font-semibold uppercase tracking-widest mb-2">Exclusive Deals</p>
            <h2 className="section-title text-white">TOP <span className="text-brand-purple-light">BOOKMAKERS</span></h2>
            <p className="font-body text-sm text-gray-400 mt-2">Claim exclusive welcome bonuses through our links</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(BOOKMAKER_AFFILIATES)
              .slice(0, 3)
              .map(([key, bm]) => (
                <Link
                  key={key}
                  to={`/go/${key}`}
                  className="card-hover group flex items-center gap-4 p-5"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center font-display text-white text-sm font-bold flex-shrink-0"
                    style={{ backgroundColor: bm.color + "33", border: `1px solid ${bm.color}55` }}
                  >
                    <span style={{ color: bm.color }}>{bm.logo}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-body font-semibold text-white text-sm">{bm.name}</p>
                    <p className="font-body text-xs text-gray-400 mt-0.5 truncate">{bm.tagline}</p>
                  </div>
                  <svg
                    className="w-4 h-4 text-gray-500 group-hover:text-brand-purple-light transition-colors flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* ── JOIN PRO CTA ───────────────────────────────────── */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-2xl border border-brand-purple/40 shadow-glow-lg bg-brand-card p-8 md:p-12 text-center">
            <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-50" />
            <div className="absolute inset-0 bg-hero-gradient opacity-60" />
            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 bg-brand-purple/15 border border-brand-purple/30 rounded-full px-4 py-1 mb-5">
                <span className="text-brand-purple-light text-sm">⚡</span>
                <span className="font-body text-sm text-brand-purple-light font-medium">Limited Spots Available</span>
              </span>
              <h2 className="section-title text-white mb-4">
                JOIN <span className="text-brand-purple-light">NEXTBET</span> PRO
              </h2>
              <p className="font-body text-gray-400 text-base max-w-lg mx-auto mb-8 leading-relaxed">
                Unlock every pick, full analysis reports, line movement alerts, and exclusive bookmaker bonuses. Starting at just $19.99/mo.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/pricing" className="btn-primary text-base px-8 py-4 animate-pulse-glow">
                  Get NEXTBET Pro →
                </Link>
                <Link to="/picks" className="btn-secondary text-base px-8 py-4">
                  Browse Free Picks
                </Link>
              </div>
              <p className="font-body text-xs text-gray-600 mt-5">No contracts · Cancel anytime · Secure checkout via PayPal</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
