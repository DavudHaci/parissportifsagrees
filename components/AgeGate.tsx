"use client";

import { useEffect, useState } from "react";
import { HELPLINE_URL } from "@/lib/site";

const AGE_KEY = "age_confirmed_18";

export default function AgeGate() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(AGE_KEY) !== "yes") setVisible(true);
  }, []);

  const confirm = () => {
    localStorage.setItem(AGE_KEY, "yes");
    setVisible(false);
  };

  return (
    <div className={`age-gate${visible ? " visible" : ""}`} role="dialog" aria-modal="true" aria-labelledby="age-title">
      <div className="card">
        <span className="badge-18" style={{ color: "#c0392b" }}>18+</span>
        <h2 id="age-title">Avez-vous 18 ans ou plus ?</h2>
        <p>Ce site présente des opérateurs de jeux d&apos;argent. Son accès est strictement réservé aux personnes majeures.</p>
        <div className="actions">
          <button className="btn" onClick={confirm}>J&apos;ai 18 ans ou plus</button>
          <button className="btn btn-secondary" onClick={() => (window.location.href = HELPLINE_URL)}>
            J&apos;ai moins de 18 ans
          </button>
        </div>
      </div>
    </div>
  );
}
