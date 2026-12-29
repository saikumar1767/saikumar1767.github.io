import React from "react";
import { education } from "../data/portfolioData";

export default function EducationSection() {
  return (
    <section id="education" className="section container" aria-labelledby="education-title" tabIndex={-1}>
      <h2 id="education-title">Education</h2>
      <div className="schools">
        {education.map(school => (
          <article key={school.institution}>
            <h3>{school.institution}</h3>
            <p>{school.degree}</p>
            <small>{school.year} · GPA {school.gpa}</small>
          </article>
        ))}
      </div>
    </section>
  );
}
