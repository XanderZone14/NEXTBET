import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import PickCard from "../components/PickCard";
import SportFilter from "../components/SportFilter";
import { PICKS } from "../data/picks";

const SORT_OPTIONS = [
  { value: "confidence", label: "Confidence" },
  { value: "date", label: "Match Date" },
  { value: "odds", label: "Best Odds" },
];

export default function Picks() {
  const [searchParams] = useSearchParams();
  const [activeSport, setActiveSport] = useState(searchParams.get("sport") || "all");
  const [sort, setSort] = useState("confidence");

  useEffect(() => {
    const sport = searchParams.get("sport");
    if (sport) setActiveSport(sport);
  }, [searchParams]);

  const filtered = PICKS.filter((p) => activeSport === "all" || p.sport === activeSport);

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "confidence") return b.confidence - a.confidence;
    if (sort === "date") return new Date(a.matchDate) - new Date(b.matchDate);
    if (sort === "odds") {
      const toNum = (o) => parseInt(o.replace("+", ""));
      return toNum(b.odds) - toNum(a.odds);
    }
    return 0;
  });

  const winRate = Math.round((PICKS.filter((p) => p.confidence >= 70).length / PICKS.length) * 100);

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-10">
          <p className="font-body text-xs text-brand-purple-light font-semibold uppercase tracking-widest mb-2">
            Expert Analysis
          </p>
          <h1 className="section-title text-white mb-2">
            TODAY'S <span className="text-brand-purple-light">PICKS</span>
          </h1>
          <p className="font-body text-gray-400 text-base">
            {PICKS.length} picks across 7 sports · Updated daily by our analyst team
          </p>
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          {[
            { label: "Active Picks", value: PICKS.length },
            { label: "Avg Confidence", value: `${Math.round(PICKS.reduce((a, b) => a + b.confidence, 0) / PICKS.length)}%` },
            { label: "High Confidence", value: PICKS.filter((p) => p.confidence >= 80).length },
          ].map(({ label, value }) => (
            <div key={label} className="card text-center py-3">
              <p className="font-display text-2xl text-brand-purple-light">{value}</p>
              <p className="font-body text-xs text-gray-500 mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* Filters + Sort */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <SportFilter active={activeSport} onChange={setActiveSport} />
          <div className="flex items-center gap-2">
            <span className="font-body text-xs text-gray-500">Sort by:</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-brand-card border border-brand-border text-white font-body text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-brand-purple"
            >
              {SORT_OPTIONS.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Results count */}
        <p className="font-body text-sm text-gray-500 mb-5">
          Showing <span className="text-white font-medium">{sorted.length}</span> pick
          {sorted.length !== 1 ? "s" : ""}
          {activeSport !== "all" && (
            <> in <span className="text-brand-purple-light capitalize">{activeSport.toUpperCase()}</span></>
          )}
        </p>

        {/* Grid */}
        {sorted.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {sorted.map((pick) => (
              <PickCard key={pick.id} pick={pick} featured={pick.featured} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 card">
            <p className="text-4xl mb-4">🔍</p>
            <p className="font-display text-2xl text-white tracking-wide mb-2">No picks found</p>
            <p className="font-body text-gray-400 text-sm">
              No picks available for this sport right now. Check back later.
            </p>
          </div>
        )}

        {/* Upsell banner */}
        <div className="mt-12 card border-brand-purple/40 shadow-glow-sm p-6 sm:p-8 text-center">
          <p className="font-display text-3xl text-white tracking-wide mb-2">
            WANT THE <span className="text-brand-purple-light">FULL BREAKDOWN?</span>
          </p>
          <p className="font-body text-gray-400 text-sm mb-5 max-w-md mx-auto">
            Pro members get line movement alerts, full analysis reports, injury intelligence, and private Telegram group access.
          </p>
          <a href="/pricing" className="btn-primary inline-flex text-sm animate-pulse-glow">
            Unlock Pro Access →
          </a>
        </div>
      </div>
    </div>
  );
}
