import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { profile, projects } from "../data/portfolioData";

export default function ProjectsSection() {
  return (
    <section id="projects" className="tint" aria-labelledby="projects-title" tabIndex={-1}>
      <div className="section container">
        <h2 id="projects-title">Selected projects</h2>
        {projects.map(({ title, repo }) => (
          <a className="text-link" key={repo} href={`${profile.github}/${repo}`} target="_blank" rel="noreferrer">
            {title} <FiArrowUpRight aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}
