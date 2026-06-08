import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { BOOKMAKER_AFFILIATES } from "../data/sports";

export default function Redirect() {
  const { bookmaker } = useParams();
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(3);
  const [dots, setDots] = useState(".");

  const bm = BOOKMAKER_AFFILIATES[bookmaker];

  useEffect(() => {
    if (!bm) {
      navigate("/", { replace: true });
      return;
    }

    // Track click in localStorage
    const storageKey = `nextbet_click_${bookmaker}`;
    const existing = parseInt(localStorage.getItem(storageKey) || "0");
    localStorage.setItem(storageKey, String(existing + 1));
    localStorage.setItem(`nextbet_last_click`, JSON.stringify({
      bookmaker,
      timestamp: new Date().toISOString(),
    }));

    // Animated dots
    const dotsInterval = setInterval(() => {
      setDots((d) => (d.length >= 3 ? "." : d + "."));
    }, 500);

    // Countdown
    const countdownInterval = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          clearInterval(countdownInterval);
          clearInterval(dotsInterval);
          window.location.href = bm.url;
          return 0;
        }
        return c - 1;
      });
    }, 1000);

    return () => {
      clearInterval(countdownInterval);
      clearInterval(dotsInterval);
    };
  }, [bookmaker, bm, navigate]);

  if (!bm) return null;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-brand-bg">
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-50 pointer-events-none" />
      <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />

      <div className="relative z-10 text-center max-w-md w-full">
        {/* NEXTBET logo */}
        <div className="flex items-center justify-center gap-2 mb-10">
          <div className="w-8 h-8 rounded-lg bg-brand-purple flex items-center justify-center shadow-glow">
            <span className="font-display text-white text-sm">NB</span>
          </div>
          <span className="font-display text-2xl tracking-widest text-white">NEXTBET</span>
        </div>

        {/* Card */}
        <div className="card border-brand-purple/40 shadow-glow p-8">
          {/* Spinner */}
          <div className="relative w-16 h-16 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full border-2 border-brand-border" />
            <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-brand-purple-light animate-spin-slow" />
            <div
              className="absolute inset-2 rounded-full flex items-center justify-center font-display text-lg text-white"
              style={{ backgroundColor: bm.color + "22", border: `1px solid ${bm.color}44` }}
            >
              <span style={{ color: bm.color }}>{bm.logo}</span>
            </div>
          </div>

          <p className="font-body text-sm text-gray-500 uppercase tracking-widest mb-2">Taking you to</p>
          <h1 className="font-display text-4xl text-white tracking-wider mb-1">{bm.name}</h1>
          <p className="font-body text-sm text-gray-400 mb-6">{bm.tagline}</p>

          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="font-body text-gray-500 text-sm">Redirecting in</span>
            <span className="font-display text-2xl text-brand-purple-light">{countdown}</span>
            <span className="font-body text-gray-500 text-sm">seconds{dots}</span>
          </div>

          {/* Progress bar */}
          <div className="h-1 bg-brand-bg rounded-full overflow-hidden mb-6">
            <div
              className="h-full bg-brand-purple rounded-full transition-all duration-1000"
              style={{ width: `${((3 - countdown) / 3) * 100}%` }}
            />
          </div>

          <a
            href={bm.url}
            className="btn-primary w-full block text-center text-sm"
          >
            Go to {bm.name} Now →
          </a>
        </div>

        <p className="font-body text-xs text-gray-600 mt-5">
          NEXTBET may earn a commission from this referral. Gamble responsibly. 18+ only.
        </p>
      </div>
    </div>
  );
}
