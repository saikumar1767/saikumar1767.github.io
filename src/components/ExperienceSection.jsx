import React from "react";
import { experience } from "../data/portfolioData";

export default function ExperienceSection() {
  return (
    <section id="experience" className="section container" aria-labelledby="experience-title" tabIndex={-1}>
      <h2 id="experience-title">Experience</h2>
      {experience.map(job => (
        <article key={job.id} className="job" id={job.id} tabIndex={-1}>
          <div className="dates">
            {job.duration}
            <span>{job.location}</span>
          </div>
          <div className="job-body">
            <h3>{job.company}</h3>
            <div className="role">{job.role}</div>
            <p>{job.description}</p>
            {job.highlights && (
              <ul>{job.highlights.map(line => <li key={line}>{line}</li>)}</ul>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
