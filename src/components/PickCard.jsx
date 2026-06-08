import { Link } from "react-router-dom";
import { SPORT_COLORS } from "../data/sports";

function ConfidenceMeter({ value }) {
  const color =
    value >= 80 ? "bg-green-500" : value >= 65 ? "bg-yellow-500" : "bg-orange-500";

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="font-body text-xs text-gray-500 uppercase tracking-wide">Confidence</span>
        <span
          className={`font-body text-xs font-bold ${
            value >= 80 ? "text-green-400" : value >= 65 ? "text-yellow-400" : "text-orange-400"
          }`}
        >
          {value}%
        </span>
      </div>
      <div className="h-1.5 bg-brand-bg rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${color}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

const SPORT_ICONS = {
  nfl: "🏈",
  nba: "🏀",
  ufc: "🥊",
  soccer: "⚽",
  mlb: "⚾",
  tennis: "🎾",
  cricket: "🏏",
};

export default function PickCard({ pick, featured = false }) {
  const {
    sport,
    league,
    homeTeam,
    awayTeam,
    prediction,
    predictionType,
    odds,
    confidence,
    analyst,
    analystTitle,
    summary,
    matchDate,
  } = pick;

  const dateObj = new Date(matchDate);
  const formattedDate = dateObj.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  });

  const sportColor = SPORT_COLORS[sport] || "text-brand-purple-light bg-brand-purple/10 border-brand-border";

  return (
    <article
      className={`card-hover flex flex-col gap-4 animate-fade-in ${
        featured ? "border-brand-purple/40 shadow-glow-sm" : ""
      }`}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`label-sport border ${sportColor}`}>
            {SPORT_ICONS[sport]} {league}
          </span>
          {featured && (
            <span className="label-sport text-brand-purple-light bg-brand-purple/15 border border-brand-purple/30">
              ⚡ Featured
            </span>
          )}
        </div>
        <span className="font-body text-xs text-gray-500 whitespace-nowrap flex-shrink-0">{formattedDate}</span>
      </div>

      {/* Teams / Matchup */}
      <div className="text-center py-2 border-y border-brand-border/50">
        <p className="font-body text-xs text-gray-500 uppercase tracking-widest mb-2">Matchup</p>
        <div className="flex items-center justify-center gap-3">
          <span className="font-display text-lg md:text-xl text-white tracking-wide text-right flex-1">
            {homeTeam}
          </span>
          <span className="font-display text-brand-purple-light text-sm tracking-widest flex-shrink-0">
            VS
          </span>
          <span className="font-display text-lg md:text-xl text-white tracking-wide text-left flex-1">
            {awayTeam}
          </span>
        </div>
      </div>

      {/* Prediction block */}
      <div className="flex items-center justify-between gap-3 bg-brand-bg/60 rounded-lg px-4 py-3 border border-brand-border/60">
        <div>
          <p className="font-body text-xs text-gray-500 uppercase tracking-wide mb-1">{predictionType}</p>
          <p className="font-display text-xl text-brand-purple-light tracking-wide">{prediction}</p>
        </div>
        <div className="text-right">
          <p className="font-body text-xs text-gray-500 uppercase tracking-wide mb-1">Odds</p>
          <p
            className={`font-display text-xl tracking-wide ${
              odds.startsWith("+") ? "text-green-400" : "text-white"
            }`}
          >
            {odds}
          </p>
        </div>
      </div>

      {/* Confidence */}
      <ConfidenceMeter value={confidence} />

      {/* Summary — blurred for non-featured as teaser */}
      <p className={`font-body text-sm text-gray-400 leading-relaxed ${!featured ? "line-clamp-2" : ""}`}>
        {summary}
      </p>

      {/* Analyst + CTA */}
      <div className="flex items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-brand-purple/20 border border-brand-border flex items-center justify-center">
            <span className="font-display text-xs text-brand-purple-light">
              {analyst.charAt(0)}
            </span>
          </div>
          <div>
            <p className="font-body text-xs font-semibold text-white">{analyst}</p>
            <p className="font-body text-xs text-gray-500">{analystTitle}</p>
          </div>
        </div>
        <Link
          to="/pricing"
          className="btn-primary text-xs py-2 px-3 whitespace-nowrap"
        >
          Full Analysis →
        </Link>
      </div>
    </article>
  );
}
