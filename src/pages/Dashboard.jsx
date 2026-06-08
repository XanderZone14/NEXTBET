import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { PICKS } from "../data/picks";
import { SPORT_COLORS } from "../data/sports";

const MOCK_USER = {
  name: "Alex B.",
  email: "alex@example.com",
  tier: "Pro",
  since: "March 2026",
  avatar: "AB",
};

const MOCK_STATS = {
  totalPicks: 42,
  wins: 28,
  losses: 11,
  pushes: 3,
  unitsProfit: 18.5,
  roi: "+22.3%",
  streak: "W4",
};

const SAVED_PICKS = PICKS.slice(0, 4);

const ACTIVITY = [
  { type: "win", desc: "Chiefs -3.5", odds: "-110", date: "Jun 8" },
  { type: "win", desc: "Over 218.5 (Celtics/Heat)", odds: "-115", date: "Jun 7" },
  { type: "loss", desc: "Liverpool ML", odds: "+115", date: "Jun 6" },
  { type: "win", desc: "Pereira by KO", odds: "-145", date: "Jun 5" },
  { type: "win", desc: "Under 8.5 (Braves/Mets)", odds: "-108", date: "Jun 4" },
];

function StatCard({ label, value, subValue, color = "text-brand-purple-light" }) {
  return (
    <div className="card text-center py-5">
      <p className={`font-display text-3xl tracking-wide ${color}`}>{value}</p>
      {subValue && <p className="font-body text-xs text-gray-500 mt-0.5">{subValue}</p>}
      <p className="font-body text-xs text-gray-500 mt-1.5 uppercase tracking-wider">{label}</p>
    </div>
  );
}

export default function Dashboard() {
  const [clickData, setClickData] = useState({});

  useEffect(() => {
    // Read affiliate click tracking from localStorage
    const bookmakers = ["draftkings", "fanduel", "betmgm", "caesars", "pointsbet"];
    const data = {};
    bookmakers.forEach((b) => {
      const count = localStorage.getItem(`nextbet_click_${b}`);
      if (count) data[b] = parseInt(count);
    });
    setClickData(data);
  }, []);

  const winRate = Math.round((MOCK_STATS.wins / (MOCK_STATS.wins + MOCK_STATS.losses)) * 100);

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-brand-purple/20 border border-brand-purple/40 flex items-center justify-center">
              <span className="font-display text-brand-purple-light text-lg">{MOCK_USER.avatar}</span>
            </div>
            <div>
              <h1 className="font-display text-3xl text-white tracking-wider">
                WELCOME BACK, <span className="text-brand-purple-light">{MOCK_USER.name.split(" ")[0].toUpperCase()}</span>
              </h1>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span className="font-body text-sm text-gray-400">
                  {MOCK_USER.tier} Member · Since {MOCK_USER.since}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-brand-purple/20 border border-brand-purple/40 text-brand-purple-light font-body text-sm font-semibold px-3 py-1.5 rounded-full">
              ⚡ {MOCK_USER.tier}
            </span>
            <Link to="/pricing" className="btn-secondary text-xs py-2 px-3">
              Upgrade
            </Link>
          </div>
        </div>

        {/* Placeholder notice */}
        <div className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-4 mb-8 flex items-start gap-3">
          <span className="text-blue-400 text-lg mt-0.5">ℹ️</span>
          <div>
            <p className="font-body text-sm text-blue-300 font-medium">Dashboard Preview Mode</p>
            <p className="font-body text-xs text-gray-400 mt-0.5">
              This is a placeholder dashboard. Full authentication and real-time data sync will be live in v2.
              <Link to="/pricing" className="text-brand-purple-light hover:underline ml-1">Manage subscription →</Link>
            </p>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          <StatCard label="Total Picks" value={MOCK_STATS.totalPicks} />
          <StatCard label="Wins" value={MOCK_STATS.wins} color="text-green-400" />
          <StatCard label="Losses" value={MOCK_STATS.losses} color="text-red-400" />
          <StatCard label="Win Rate" value={`${winRate}%`} color="text-brand-purple-light" />
          <StatCard label="Units Profit" value={`+${MOCK_STATS.unitsProfit}u`} color="text-green-400" />
          <StatCard label="Streak" value={MOCK_STATS.streak} color="text-yellow-400" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Saved Picks */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between mb-1">
              <h2 className="font-display text-2xl text-white tracking-wide">
                SAVED <span className="text-brand-purple-light">PICKS</span>
              </h2>
              <Link to="/picks" className="font-body text-xs text-brand-purple-light hover:text-white transition-colors">
                Browse picks →
              </Link>
            </div>

            {SAVED_PICKS.map((pick) => {
              const sportColor = SPORT_COLORS[pick.sport] || "text-gray-400 bg-white/5 border-brand-border";
              return (
                <div key={pick.id} className="card flex items-center gap-4">
                  <div className={`label-sport border ${sportColor} flex-shrink-0`}>
                    {pick.league}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-body text-sm text-white font-medium truncate">
                      {pick.homeTeam} vs {pick.awayTeam}
                    </p>
                    <p className="font-body text-xs text-gray-500 mt-0.5">{pick.prediction} · {pick.odds}</p>
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <p className="font-body text-xs text-gray-500">Confidence</p>
                    <p className={`font-display text-lg tracking-wide ${
                      pick.confidence >= 80 ? "text-green-400" : pick.confidence >= 65 ? "text-yellow-400" : "text-orange-400"
                    }`}>{pick.confidence}%</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right column */}
          <div className="space-y-5">
            {/* Recent activity */}
            <div>
              <h2 className="font-display text-2xl text-white tracking-wide mb-4">
                RECENT <span className="text-brand-purple-light">ACTIVITY</span>
              </h2>
              <div className="space-y-2">
                {ACTIVITY.map((a, i) => (
                  <div key={i} className="card flex items-center gap-3 py-3">
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0 font-bold ${
                        a.type === "win"
                          ? "bg-green-500/20 text-green-400"
                          : "bg-red-500/20 text-red-400"
                      }`}
                    >
                      {a.type === "win" ? "W" : "L"}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="font-body text-xs text-white truncate">{a.desc}</p>
                      <p className="font-body text-xs text-gray-500">{a.odds} · {a.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* P&L chart placeholder */}
            <div className="card">
              <p className="font-display text-xl text-white tracking-wide mb-3">
                P&L <span className="text-brand-purple-light">CHART</span>
              </p>
              <div className="h-28 bg-brand-bg rounded-lg border border-brand-border flex items-center justify-center">
                <div className="text-center">
                  <p className="font-body text-xs text-gray-500">Chart coming in v2</p>
                  <p className="font-body text-xs text-gray-600 mt-0.5">ROI: <span className="text-green-400">{MOCK_STATS.roi}</span></p>
                </div>
              </div>
            </div>

            {/* Affiliate clicks */}
            {Object.keys(clickData).length > 0 && (
              <div className="card">
                <p className="font-display text-xl text-white tracking-wide mb-3">
                  YOUR <span className="text-brand-purple-light">BOOKMAKERS</span>
                </p>
                <div className="space-y-2">
                  {Object.entries(clickData).map(([bm, count]) => (
                    <div key={bm} className="flex items-center justify-between">
                      <span className="font-body text-sm text-gray-400 capitalize">{bm}</span>
                      <span className="font-body text-xs text-gray-500">{count} visit{count !== 1 ? "s" : ""}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Upgrade CTA */}
            <div className="card border-brand-purple/40 shadow-glow-sm p-5 text-center bg-brand-purple/5">
              <p className="font-display text-xl text-white tracking-wide mb-1">
                GO <span className="text-brand-purple-light">ELITE</span>
              </p>
              <p className="font-body text-xs text-gray-400 mb-4">
                Unlock the parlay builder, 1-on-1 analyst access, and more.
              </p>
              <Link to="/pricing" className="btn-primary w-full block text-center text-sm">
                Upgrade to Elite →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
