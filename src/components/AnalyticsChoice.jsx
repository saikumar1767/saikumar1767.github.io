import React, { useSyncExternalStore } from "react";
import { analytics } from "../analytics.mjs";
import "./AnalyticsChoice.css";

const disabled = () => "disabled";
const noopSubscribe = () => () => {};

export default function AnalyticsChoice({ footer = false }) {
  const state = useSyncExternalStore(
    analytics?.subscribe ?? noopSubscribe, analytics?.state ?? disabled, disabled
  );
  if (state === "disabled" || (!footer && state !== "ask")) return null;
  const blocked = state === "blocked";
  const description = (
    <div className="analytics-choice__body">
      {blocked ? (
        <p>Optional analytics are off because of your browser privacy or storage settings.</p>
      ) : (
        <>
          <p>
            Allow Google Analytics cookies for up to 30 days to measure visits, referral
            sources, link clicks and contact form outcomes? Google receives device
            and usage data. Form contents stay out of analytics. Change your
            choice in the footer.{" "}
            <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">
              How Google uses data
            </a>
          </p>
          <div className="analytics-choice__actions">
            <button type="button" onClick={() => analytics.choose("decline")}>Decline</button>
            <button type="button" onClick={() => analytics.choose("allow")}>Allow analytics</button>
          </div>
        </>
      )}
    </div>
  );
  if (!footer)
    return <aside className="analytics-choice" aria-label="Optional analytics">{description}</aside>;
  return (
    <details className="analytics-choice analytics-choice--footer">
      <summary>Privacy settings · Analytics {state === "allow" ? "on" : "off"}</summary>
      {description}
    </details>
  );
}
