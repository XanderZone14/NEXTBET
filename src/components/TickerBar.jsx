import { TICKER_SCORES } from "../data/picks";

export default function TickerBar() {
  const items = [...TICKER_SCORES, ...TICKER_SCORES];

  return (
    <div className="w-full bg-brand-card border-b border-brand-border overflow-hidden">
      <div className="flex items-center">
        <div className="flex-shrink-0 bg-brand-purple px-4 py-2.5 z-10">
          <span className="font-display text-white text-sm tracking-widest whitespace-nowrap">
            LIVE
          </span>
        </div>
        <div className="overflow-hidden flex-1">
          <div className="flex animate-ticker whitespace-nowrap">
            {items.map((item, i) => (
              <div
                key={i}
                className="inline-flex items-center gap-2 px-6 py-2.5 border-r border-brand-border/50 flex-shrink-0"
              >
                <span className="text-base">{item.sport}</span>
                <span className="font-body text-sm text-white font-medium">{item.match}</span>
                <span
                  className={`font-body text-xs font-semibold px-2 py-0.5 rounded ${
                    item.status.includes("LIVE") || item.status.includes("'") || item.status.includes("Q")
                      ? "text-green-400 bg-green-400/10"
                      : "text-gray-400 bg-white/5"
                  }`}
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
