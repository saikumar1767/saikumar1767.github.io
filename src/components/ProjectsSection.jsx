import React from "react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { archive, profile } from "../data/portfolioData";
import IncidentDemo, { sentinelRepo } from "./IncidentDemo";
import InfrastructureDemo from "./InfrastructureDemo";
import { SearchDemo, SentimentDemo } from "./ProductDemos";
import "../css/projects.css";

const azureSource = profile.github + "/Azure-DevOps/tree/main/Azure%20Workspaces%20GitHub%20Modules";
const sentinelCode = sentinelRepo + "/blob/main/";

function SourceLink({ name, url, project }) {
  return (
    <a className="text-link" data-project={project} href={url} target="_blank" rel="noreferrer">
      <FiGithub aria-hidden="true" />{name}<FiArrowUpRight aria-hidden="true" />
    </a>
  );
}

function ProductProject() {
  return (
    <article id="event-search" tabIndex={-1} className="project" data-project="Event Search">
      <div className="category">Full-stack development</div>
      <h3>Event Search</h3>
      <p>
        I built web and iOS clients around a single Flask API. That kept search
        and pagination consistent while letting me design a native SwiftUI
        experience for iPhone.
      </p>
      <SearchDemo />
      <details className="expand">
        <summary data-project="Event Search">How the search works</summary>
        <p>
          Each client sends a location and page number to the API on Google Cloud.
          The service returns one page of JSON results and caches repeat searches.
          This demo filters sample events in your browser.
        </p>
      </details>
    </article>
  );
}

function InfrastructureProject() {
  return (
    <article id="infrastructure" tabIndex={-1} className="project" data-project="Azure infrastructure">
      <div className="category">DevOps · Infrastructure as code</div>
      <h3>Azure infrastructure</h3>
      <p>
        I used Terraform to define Azure networks, Linux VMs and storage.
        Dev and prod share the same modules. The workspace sets resource
        names and tags.
      </p>
      <InfrastructureDemo />
      <SourceLink name="Terraform configuration" url={azureSource} />
    </article>
  );
}

export function AICaseStudy() {
  return (
    <section id="sentinelops" tabIndex={-1} aria-labelledby="sentinelops-title"
      className="container section featured" data-project="SentinelOps">
      <div>
        <div className="category">AI case study · Independent project</div>
        <h2 id="sentinelops-title">SentinelOps</h2>
        <p>
          A checkout request times out. Is the database down, or has the
          service run out of connections? I built SentinelOps to help on-call
          engineers answer that question before restarting a service.
        </p>
        <p>
          The assistant uses retrieval-augmented generation (RAG) to match
          logs with runbooks and past incidents. Engineers can inspect the
          evidence and approve or reject a proposed fix.
        </p>
        <p>
          I use <strong>10 test cases</strong> to check which documents the
          system retrieves and <strong>18 incidents</strong> to test the
          diagnoses. That helps me distinguish a missing runbook from a
          model misreading the right one.
        </p>
        <SourceLink name="SentinelOps source" url={sentinelRepo} />
        <details className="expand">
          <summary>Inside the AI workflow</summary>
          <p>
            I built a Python API with FastAPI and used LangGraph to coordinate
            the investigation. Chroma retrieves relevant documents. Ollama
            runs the model locally. The workflow can pause for human approval
            before sensitive actions and records the decision.
          </p>
        </details>
        <details className="expand">
          <summary>DevSecOps and security checks</summary>
          <p>
            My GitHub Actions pipeline tests
            access controls, builds a Docker image that runs as a non-root
            user and verifies that the service starts.
          </p>
          <p>
            With authentication enabled, the{" "}
            <a href={sentinelCode + "tests/test_runtime_surface.py"} target="_blank" rel="noreferrer">access tests</a>{" "}
            verify that only administrators can read service metrics. The{" "}
            <a href={sentinelCode + "tests/test_workflow_api.py"} target="_blank" rel="noreferrer">workflow tests</a>{" "}
            check that both approvals and rejections are logged. Both run in the{" "}
            <a href={sentinelCode + ".github/workflows/ci.yml"} target="_blank" rel="noreferrer">CI pipeline</a>.
          </p>
        </details>
        <details className="expand">
          <summary>Reproduce the evaluation</summary>
          <p>
            Follow the{" "}
            <a href={sentinelRepo + "#development"} target="_blank" rel="noreferrer">development setup</a>,
            then run these commands from the repository root. Compare the{" "}
            <a href={sentinelCode + "data/eval_cases/database-timeout-001.json"}
              target="_blank" rel="noreferrer">timeout case</a> with its{" "}
            <a href={sentinelCode + "data/rag_eval_cases/database-timeout-search-003.json"}
              target="_blank" rel="noreferrer">retrieval criteria</a>.
          </p>
          <pre><code>uv run pytest -q tests/test_eval_smoke.py tests/test_rag_eval.py{"\n"}uv run python scripts/run_eval_summary.py</code></pre>
        </details>
      </div>
      <IncidentDemo />
    </section>
  );
}

function MoreProjects() {
  return (
    <details className="expand archive">
      <summary>More projects</summary>
      <div>
        {archive.map(({ title, repo }) => (
          <SourceLink key={repo} project={title} name={title} url={`${profile.github}/${repo}`} />
        ))}
        <details className="expand">
          <summary data-project="Fake News Detection System">Fake News Detection · Classification study</summary>
          <p>
            I compared four classifiers on labeled news articles. Logistic regression
            reached 90% accuracy on the project dataset. The model predicts a label,
            so the underlying claims still need independent verification.
          </p>
        </details>
        <article className="sentiment-project" data-project="Market Sentiment Risk Overlay">
          <h3>Market Sentiment Risk Overlay</h3>
          <p>
            I compared VADER headline scores with simulated factor exposures.
            Move momentum below +0.50 to see why a ticker leaves the watchlist.
          </p>
          <SentimentDemo />
          <SourceLink name="Market sentiment source" url={profile.github + "/Market-Sentiment-Risk-Overlay-Agent"} />
        </article>
      </div>
    </details>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="tint" aria-labelledby="projects-title" tabIndex={-1}>
      <div className="section container">
        <h2 id="projects-title">Full-stack and infrastructure projects</h2>
        <div className="pair">
          <ProductProject />
          <InfrastructureProject />
        </div>
        <MoreProjects />
      </div>
    </section>
  );
}
