import AnalyticsChoice from "./AnalyticsChoice";
import React from "react";
import { FiArrowDown, FiArrowDownRight, FiArrowUpRight, FiMapPin } from "react-icons/fi";
import { experience, outcomes, profile } from "../data/portfolioData";

export default function HeroSection() {
  return (
    <section className="hero" id="top" aria-labelledby="headline" tabIndex={-1}>
      <div className="container intro">
        <div>
          <div className="byline">
            Software engineer
            <span><FiMapPin aria-hidden="true" />{profile.location}</span>
          </div>
          <h1 id="headline">I build real-time<br /><em>equity risk</em> systems.</h1>
          <p className="summary">
            At <strong>ExodusPoint Capital Management</strong>, I build the pipelines
            and APIs that help risk managers track portfolio exposures and
            understand what drives returns as markets move.
          </p>
          <div className="actions">
            <a className="button primary" href={profile.resumeHref} target="_blank" rel="noreferrer">
              View résumé <FiArrowUpRight aria-hidden="true" />
            </a>
            <a className="button secondary" href="#projects">
              See selected work <FiArrowDown aria-hidden="true" />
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
    </section>
  );
}
