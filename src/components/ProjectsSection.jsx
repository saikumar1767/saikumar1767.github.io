import React from "react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { archive, profile } from "../data/portfolioData";
import IncidentDemo, { sentinelRepo } from "./IncidentDemo";
import { SearchDemo, SentimentDemo } from "./ProductDemos";
import "../css/projects.css";

function SourceLink({ name, url, project }) {
  return (
    <a className="text-link" data-project={project} href={url} target="_blank" rel="noreferrer">
      <FiGithub aria-hidden="true" />{name}<FiArrowUpRight aria-hidden="true" />
    </a>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="tint" aria-labelledby="projects-title" tabIndex={-1}>
      <div className="section container">
        <h2 id="projects-title">Selected projects</h2>
        <article className="project featured" data-project="SentinelOps">
          <div>
            <div className="category">Applied AI · Developer tools</div>
            <h3>SentinelOps</h3>
            <p>
              I built a local incident diagnostics tool that connects application logs
              to source code, runbooks and prior incidents. It shows the evidence
              behind a proposed cause and pauses for approval before sensitive actions.
            </p>
            <p>
              The evaluation suite includes 18 diagnostic cases and 10 retrieval cases.
              I test retrieval separately so I can tell when the system found the wrong
              evidence.
            </p>
            <SourceLink name="SentinelOps source" url={sentinelRepo} />
            <details className="expand">
              <summary>Reproduce the evaluation</summary>
              <p>
                Follow the <a href={sentinelRepo + "#development"} target="_blank" rel="noreferrer">development setup</a>,
                then run these commands from the repository root. Compare the results with
                the <a href={sentinelRepo + "/blob/main/data/eval_cases/database-timeout-001.json"}
                  target="_blank" rel="noreferrer">timeout case</a> and its{" "}
                <a href={sentinelRepo + "/blob/main/data/rag_eval_cases/database-timeout-search-003.json"}
                  target="_blank" rel="noreferrer">retrieval criteria</a>.
              </p>
              <pre><code>uv run pytest -q tests/test_eval_smoke.py tests/test_rag_eval.py{"\n"}uv run python scripts/run_eval_summary.py</code></pre>
            </details>
          </div>
          <IncidentDemo />
        </article>
        <div className="pair">
          <article className="project" data-project="Market Sentiment Risk Overlay">
            <div className="category">Python · Data analysis</div>
            <h3>Market Sentiment Risk Overlay</h3>
            <p>
              I compare VADER headline scores with simulated factor exposures.
              Try moving momentum below +0.50 to see why a ticker leaves the
              watchlist. The flag highlights a mismatch for review.
            </p>
            <SentimentDemo />
            <SourceLink name="Market sentiment source" url={profile.github + "/Market-Sentiment-Risk-Overlay-Agent"} />
          </article>
          <article id="event-search" tabIndex={-1} className="project" data-project="Event Search">
            <div className="category">Flask · SwiftUI</div>
            <h3>Event Search</h3>
            <p>
              I built one search API for web and iOS clients. Pagination limits the
              results each device downloads, and caching avoids repeat requests when
              someone revisits a search.
            </p>
            <SearchDemo />
            <details className="expand">
              <summary data-project="Event Search">How the search works</summary>
              <p>
                The client sends a location and page number to a Flask service on Google
                Cloud. The service returns JSON that the web and iOS clients render in
                their own layouts. This preview filters a small local dataset.
              </p>
            </details>
          </article>
        </div>
        <details className="expand archive">
          <summary>More projects</summary>
          <div>
            {archive.map(({ title, repo }) => (
              <SourceLink key={repo} project={title} name={title} url={`${profile.github}/${repo}`} />
            ))}
            <details className="expand">
              <summary data-project="Fake News Detection System">Fake News Detection · Classification study</summary>
              <p>
                I compared logistic regression, a support vector machine, Naive Bayes
                and a perceptron on labeled news articles. Logistic regression reached
                90% accuracy on the project dataset. A label reflects the classifier’s
                prediction and still needs independent fact-checking.
              </p>
            </details>
          </div>
        </details>
      </div>
    </section>
  );
}
