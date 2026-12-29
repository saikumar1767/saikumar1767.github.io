import AnalyticsChoice from "./AnalyticsChoice";
import React from "react";
import { FiCode, FiCloud, FiCpu, FiArrowDown, FiArrowDownRight, FiArrowUpRight, FiMapPin } from "react-icons/fi";
import { experience, outcomes, profile } from "../data/portfolioData";

const examples = [
  { title: "Applied AI", detail: "Retrieval and evaluation in SentinelOps", href: "#sentinelops", Icon: FiCpu },
  { title: "Full-stack leadership", detail: "Web and mobile at TurboHire", href: "#turbohire", Icon: FiCode },
  { title: "DevOps & infrastructure", detail: "Azure environments with Terraform", href: "#infrastructure", Icon: FiCloud },
];

export default function HeroSection() {
  return (
    <section className="hero" id="top" aria-labelledby="headline" tabIndex={-1}>
      <div className="container intro">
        <div>
          <div className="byline">
            Full-stack engineering
            <span><FiMapPin aria-hidden="true" />{profile.location}</span>
          </div>
          <h1 id="headline">AI Software Engineer{" "}<br /><em>&amp; Forward Deployed Engineer</em></h1>
          <p className="summary">
            I work directly with users to automate the steps that slow them down.
            At ExodusPoint, I cut manual triage by 40% with automated alert routing.
            I built SentinelOps so on-call engineers can check an AI diagnosis
            against logs, runbooks and past incidents.
          </p>
          <div className="actions">
            <a className="button primary" href="#sentinelops">
              AI case study <FiArrowDown aria-hidden="true" />
            </a>
            <a className="button secondary" href={profile.resumeHref} target="_blank" rel="noreferrer">
              View résumé <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <AnalyticsChoice />
        </div>
        <aside className="impact" aria-label="Selected outcomes">
          <div className="impact-label">Selected outcomes</div>
          <svg className="waves" aria-hidden="true" viewBox="0 0 240 100" fill="none">
            {Array.from({ length: 15 }, (_, i) => (
              <path key={i} d={`M0 ${10 + i * 7} C75 ${25 + i * 7},95 ${-38 + i * 5},145 ${6 + i * 3} S225 ${52 + i * 2},260 ${-28 + i * 7}`} />
            ))}
          </svg>
          {outcomes.map(({ value, label, role }) => (
            <a key={label} href={`#${role}`}>
              <strong>{value}</strong>
              <span>{label}<small>{experience.find(item => item.id === role).company}</small></span>
              <FiArrowDownRight aria-hidden="true" />
            </a>
          ))}
        </aside>
      </div>
      <div className="container examples">
        {examples.map(({ title, detail, href, Icon }) => (
          <a key={href} href={href}>
            <Icon aria-hidden="true" />
            <span><strong>{title}</strong>{detail}</span>
            <FiArrowDownRight aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}
