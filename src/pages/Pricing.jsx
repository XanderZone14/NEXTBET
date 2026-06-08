import { useState } from "react";
import PayPalButton from "../components/PayPalButton";

const TIERS = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    period: "",
    tagline: "Get started with picks",
    cta: "Start Free",
    ctaType: "link",
    color: "border-brand-border",
    highlight: false,
    features: [
      { text: "2 free picks per week", included: true },
      { text: "Sport category filtering", included: true },
      { text: "Confidence ratings (visible)", included: true },
      { text: "Basic match previews", included: true },
      { text: "Full analysis reports", included: false },
      { text: "Line movement alerts", included: false },
      { text: "Injury intelligence feed", included: false },
      { text: "Private Telegram group", included: false },
      { text: "Exclusive bookmaker bonuses", included: false },
      { text: "Parlay builder tool", included: false },
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: "$19.99",
    period: "/mo",
    tagline: "The essential edge",
    cta: "Subscribe with PayPal",
    ctaType: "paypal",
    badge: "Most Popular",
    color: "border-brand-purple shadow-glow",
    highlight: true,
    features: [
      { text: "Unlimited picks (all sports)", included: true },
      { text: "Sport category filtering", included: true },
      { text: "Confidence ratings (visible)", included: true },
      { text: "Full analysis reports", included: true },
      { text: "Line movement alerts", included: true },
      { text: "Injury intelligence feed", included: true },
      { text: "Private Telegram group", included: true },
      { text: "Exclusive bookmaker bonuses", included: true },
      { text: "Parlay builder tool", included: false },
      { text: "1-on-1 analyst Q&A", included: false },
    ],
  },
  {
    id: "elite",
    name: "Elite",
    price: "$49.99",
    period: "/mo",
    tagline: "Maximum edge",
    cta: "Subscribe with PayPal",
    ctaType: "paypal",
    badge: "Best Value",
    color: "border-brand-purple-light/60",
    highlight: false,
    features: [
      { text: "Everything in Pro", included: true },
      { text: "Sport category filtering", included: true },
      { text: "Confidence ratings (visible)", included: true },
      { text: "Full analysis reports", included: true },
      { text: "Line movement alerts", included: true },
      { text: "Injury intelligence feed", included: true },
      { text: "Private Telegram group", included: true },
      { text: "Exclusive bookmaker bonuses", included: true },
      { text: "Parlay builder tool", included: true },
      { text: "1-on-1 analyst Q&A", included: true },
    ],
  },
];

const TRUST_BADGES = [
  { icon: "🔒", label: "256-bit SSL Secure" },
  { icon: "↩️", label: "Cancel Anytime" },
  { icon: "🛡️", label: "PayPal Buyer Protection" },
  { icon: "📞", label: "24h Support" },
];

const FAQ = [
  {
    q: "Can I cancel my subscription anytime?",
    a: "Yes, absolutely. Cancel with one click through PayPal — no questions asked, no fees. Your access continues until the end of the billing period.",
  },
  {
    q: "Are these real picks or just guesses?",
    a: "Our picks are data-driven selections backed by statistical models, line movement analysis, and expert analyst research. Past performance does not guarantee future results.",
  },
  {
    q: "What bookmakers do you partner with?",
    a: "We partner with DraftKings, FanDuel, BetMGM, Caesars, and PointsBet. All are licensed and regulated sportsbooks.",
  },
  {
    q: "Is this legal?",
    a: "NEXTBET is an affiliate marketing and information platform. We do not accept bets ourselves. All affiliated sportsbooks operate legally in supported states.",
  },
];

export default function Pricing() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="font-body text-xs text-brand-purple-light font-semibold uppercase tracking-widest mb-3">
            Simple Pricing
          </p>
          <h1 className="section-title text-white mb-4">
            CHOOSE YOUR <span className="text-brand-purple-light">EDGE</span>
          </h1>
          <p className="font-body text-gray-400 text-base max-w-xl mx-auto">
            Join 2,400+ bettors who trust NEXTBET for their picks. No lock-in, no hidden fees — just edge.
          </p>
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 mb-12">
          {TRUST_BADGES.map(({ icon, label }) => (
            <div key={label} className="flex items-center gap-2">
              <span className="text-lg">{icon}</span>
              <span className="font-body text-sm text-gray-400">{label}</span>
            </div>
          ))}
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`relative bg-brand-card border rounded-2xl p-6 flex flex-col gap-5 ${tier.color} ${
                tier.highlight ? "md:-mt-4 md:mb-4" : ""
              }`}
            >
              {tier.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-brand-purple text-white font-body text-xs font-bold px-4 py-1 rounded-full shadow-glow-sm whitespace-nowrap">
                    {tier.badge}
                  </span>
                </div>
              )}

              <div>
                <p className="font-body text-sm text-gray-500 uppercase tracking-widest mb-1">{tier.name}</p>
                <div className="flex items-end gap-1">
                  <span className="font-display text-5xl text-white tracking-wide">{tier.price}</span>
                  {tier.period && (
                    <span className="font-body text-gray-400 text-sm mb-2">{tier.period}</span>
                  )}
                </div>
                <p className="font-body text-sm text-gray-400 mt-1">{tier.tagline}</p>
              </div>

              {/* Feature list */}
              <ul className="space-y-2.5 flex-1">
                {tier.features.map(({ text, included }) => (
                  <li key={text} className="flex items-center gap-2.5">
                    <span
                      className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 text-xs ${
                        included
                          ? "bg-green-500/20 text-green-400"
                          : "bg-white/5 text-gray-600"
                      }`}
                    >
                      {included ? "✓" : "✕"}
                    </span>
                    <span
                      className={`font-body text-sm ${
                        included ? "text-gray-300" : "text-gray-600 line-through"
                      }`}
                    >
                      {text}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="mt-2">
                {tier.ctaType === "paypal" ? (
                  <PayPalButton tier={tier.name} price={tier.price} />
                ) : (
                  <a
                    href="/picks"
                    className="block text-center btn-secondary py-3 w-full"
                  >
                    {tier.cta}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Feature comparison table */}
        <div className="mb-16">
          <h2 className="section-title text-white text-center mb-8">
            FULL <span className="text-brand-purple-light">COMPARISON</span>
          </h2>
          <div className="card overflow-x-auto">
            <table className="w-full min-w-[480px]">
              <thead>
                <tr className="border-b border-brand-border">
                  <th className="text-left py-3 px-4 font-body text-sm text-gray-500 font-medium">Feature</th>
                  {TIERS.map((t) => (
                    <th
                      key={t.id}
                      className={`py-3 px-4 font-body text-sm font-semibold text-center ${
                        t.highlight ? "text-brand-purple-light" : "text-white"
                      }`}
                    >
                      {t.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TIERS[0].features.map(({ text }, i) => (
                  <tr key={text} className={`border-b border-brand-border/50 ${i % 2 === 0 ? "bg-brand-bg/20" : ""}`}>
                    <td className="py-3 px-4 font-body text-sm text-gray-400">{text}</td>
                    {TIERS.map((tier) => (
                      <td key={tier.id} className="py-3 px-4 text-center">
                        <span
                          className={`text-sm ${
                            tier.features[i].included ? "text-green-400" : "text-gray-600"
                          }`}
                        >
                          {tier.features[i].included ? "✓" : "—"}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="border-t border-brand-border">
                  <td className="py-4 px-4 font-body text-sm font-semibold text-white">Monthly price</td>
                  {TIERS.map((t) => (
                    <td
                      key={t.id}
                      className={`py-4 px-4 text-center font-display text-xl tracking-wide ${
                        t.highlight ? "text-brand-purple-light" : "text-white"
                      }`}
                    >
                      {t.price}
                      {t.period}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto">
          <h2 className="section-title text-white text-center mb-8">
            COMMON <span className="text-brand-purple-light">QUESTIONS</span>
          </h2>
          <div className="space-y-3">
            {FAQ.map(({ q, a }, i) => (
              <div key={i} className="card cursor-pointer" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                <div className="flex items-center justify-between gap-3">
                  <p className="font-body font-semibold text-white text-sm">{q}</p>
                  <svg
                    className={`w-5 h-5 text-brand-purple-light flex-shrink-0 transition-transform ${
                      openFaq === i ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
                {openFaq === i && (
                  <p className="font-body text-sm text-gray-400 mt-3 leading-relaxed animate-fade-in">{a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
