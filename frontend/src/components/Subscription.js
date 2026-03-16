import React from "react";
import { subscribe } from "../services/api";

export default function Subscription() {

  const buy = () => {

    const data = {
      subscriptionId: Math.floor(Math.random()*100000),
      userId: 10,
      planId: 1401,
      paymentId: Math.floor(Math.random()*100000),
      method: "Credit Card"
    };

    subscribe(data).then(() =>
      alert("Subscription successful")
    );
  };

  return (
    <div>
      <h2>Upgrade to Premium</h2>

      <button onClick={buy}>
        Buy Subscription
      </button>
    </div>
  );
}