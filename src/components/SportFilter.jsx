import { SPORTS } from "../data/sports";

export default function SportFilter({ active, onChange }) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {SPORTS.map(({ id, label, icon }) => (
        <button
          key={id}
          onClick={() => onChange(id)}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-body text-sm font-medium transition-all duration-200 border ${
            active === id
              ? "bg-brand-purple border-brand-purple text-white shadow-glow-sm"
              : "bg-transparent border-brand-border text-gray-400 hover:border-brand-purple/50 hover:text-white"
          }`}
        >
          <span className="text-base leading-none">{icon}</span>
          <span className="hidden sm:inline">{label}</span>
        </button>
      ))}
    </div>
  );
}
