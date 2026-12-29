import React from "react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { archive, profile } from "../data/portfolioData";
import IncidentDemo, { sentinelRepo } from "./IncidentDemo";
import InfrastructureDemo from "./InfrastructureDemo";
import SearchDemo from "./SearchDemo";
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
    <section id="work" tabIndex={-1} aria-labelledby="sentinelops-title"
      className="container section featured">
      <div id="sentinelops" tabIndex={-1} data-project="SentinelOps">
        <div className="category">Independent AI project</div>
        <h2 id="sentinelops-title">SentinelOps</h2>
        <p>
          At <a href="#exoduspoint">ExodusPoint</a>, I automated alert routing,
          cutting manual triage by <strong>40%</strong>. Outside work, I built
          SentinelOps to help on-call engineers investigate what went
          wrong once an alert lands.
        </p>
        <p>
          Before trying a fix suggested by AI, I’d want to know why it
          might work. I designed SentinelOps to show which logs, runbooks
          and past incidents support a diagnosis. The engineer decides
          whether to act.
        </p>
        <SourceLink name="SentinelOps source" url={sentinelRepo} />
        <details className="expand">
          <summary>Inside the AI workflow</summary>
          <p>
            I built the investigation workflow in Python with FastAPI and
            LangGraph. For retrieval-augmented generation (RAG), Chroma finds
            relevant documents and Ollama runs the model locally. Sensitive
            actions can require human approval, and the service records the
            decision.
          </p>
        </details>
        <details className="expand">
          <summary>DevSecOps checks</summary>
          <p>
            My GitHub Actions pipeline tests access controls, builds a Docker
            image that runs as a non-root user and verifies that the service
            starts.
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
            I test retrieval and diagnosis separately. Ten cases test which
            documents the system finds, and 18 incidents test its conclusions.
            That helps me tell whether the system missed a runbook or
            misinterpreted it.
          </p>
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
      </div>
    </details>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="tint" aria-labelledby="projects-title" tabIndex={-1}>
      <div className="section container">
        <h2 id="projects-title">Other projects</h2>
        <div className="pair">
          <ProductProject />
          <InfrastructureProject />
        </div>
        <MoreProjects />
      </div>
    </section>
  );
}
