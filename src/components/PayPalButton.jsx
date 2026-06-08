import { useState } from "react";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";

const PAYPAL_CLIENT_ID = "YOUR_PAYPAL_CLIENT_ID";

const PLAN_IDS = {
  pro: "YOUR_PAYPAL_PRO_PLAN_ID",
  elite: "YOUR_PAYPAL_ELITE_PLAN_ID",
};

function SubscribeButton({ tier, planId, price }) {
  const [status, setStatus] = useState("idle"); // idle | success | error

  if (status === "success") {
    return (
      <div className="text-center py-4 px-5 bg-green-500/10 border border-green-500/30 rounded-xl animate-fade-in">
        <div className="text-2xl mb-2">🎉</div>
        <p className="font-body font-semibold text-green-400 text-sm">Subscribed to {tier}!</p>
        <p className="font-body text-xs text-gray-400 mt-1">Check your email for confirmation.</p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="text-center py-4 px-5 bg-red-500/10 border border-red-500/30 rounded-xl">
        <p className="font-body text-red-400 text-sm">Payment cancelled or failed.</p>
        <button
          onClick={() => setStatus("idle")}
          className="font-body text-xs text-gray-400 underline mt-2"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <PayPalScriptProvider
      options={{
        clientId: PAYPAL_CLIENT_ID,
        vault: true,
        intent: "subscription",
        components: "buttons",
      }}
    >
      <PayPalButtons
        style={{
          shape: "rect",
          color: "gold",
          layout: "vertical",
          label: "subscribe",
          height: 44,
        }}
        createSubscription={(data, actions) =>
          actions.subscription.create({ plan_id: planId })
        }
        onApprove={(data) => {
          console.log("Subscription approved:", data.subscriptionID);
          setStatus("success");
        }}
        onError={(err) => {
          console.error("PayPal error:", err);
          setStatus("error");
        }}
        onCancel={() => setStatus("error")}
      />
    </PayPalScriptProvider>
  );
}

export default function PayPalButton({ tier, price }) {
  const planId = PLAN_IDS[tier.toLowerCase()];
  return <SubscribeButton tier={tier} planId={planId} price={price} />;
}
