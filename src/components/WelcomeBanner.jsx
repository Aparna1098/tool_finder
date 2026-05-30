import React from "react";
import "./WelcomeBanner.css";

export default function WelcomeBanner() {
  return (
    <div className="welcome-banner">
      <span className="welcome-product">Tool Finder</span>
      <span className="welcome-sep">·</span>
      <span className="welcome-tagline">
        I'll help you choose the right tool — in under a minute.
      </span>
    </div>
  );
}
