import React, { useState } from "react";
import { FiTerminal } from "react-icons/fi";
import { profile } from "../data/portfolioData";

export const sentinelRepo = profile.github + "/Sentinel-Ops";
const steps = ["Logs", "Evidence", "Decision"];

// A guided reading of database-timeout-001, not a live model response.
export default function IncidentDemo() {
  const [step, setStep] = useState(0);
  return (
    <div className="console">
      <div className="console-title"><FiTerminal aria-hidden="true" />Sample incident · Checkout timeout</div>
      <div className="step-list interactive" role="group" aria-label="Investigation steps">
        {steps.map((label, index) => (
          <button data-project="SentinelOps" key={label} type="button" aria-pressed={step === index} onClick={() => setStep(index)}>
            {index + 1}. {label}
          </button>
        ))}
      </div>
      <div className="readout" aria-live="polite" aria-atomic="true">
        {step === 0 && (
          <>
            <ul className="log">
              <li><time>07:10:22</time> Database connection timeout after 30 seconds</li>
              <li><time>07:10:23</time> Retrying connection attempt 1 of 3</li>
              <li><time>07:10:24</time> Connection pool exhausted</li>
            </ul>
            <p>The checkout service can’t get a database connection. What should the on-call engineer check first?</p>
          </>
        )}
        {step === 1 && (
          <>
            <h3>Start with the connection pool</h3>
            <p>The last log line points to pool exhaustion. The timeout alone doesn’t prove the database is down.</p>
            <p>The <a href={sentinelRepo + "/blob/main/data/knowledge/runbooks/database-timeout-runbook.md"}
              target="_blank" rel="noreferrer">timeout runbook</a> calls for checking reachability, long transactions and lock waits.</p>
          </>
        )}
        {step === 2 && (
          <>
            <h3>Pause before changing the service</h3>
            <p>Rule out a blind restart. It could interrupt healthy requests without freeing the blocked connections.</p>
            <p>Check database health first. If the pool is still saturated, an engineer can approve a temporary reduction in concurrency.</p>
          </>
        )}
      </div>
    </div>
  );
}
