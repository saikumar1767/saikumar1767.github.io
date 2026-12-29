import React from "react";
import { FiArrowDown, FiGithub, FiLinkedin, FiMapPin } from "react-icons/fi";
import { profile } from "../data/portfolioData";
import portrait from "../assets/jpeg/pic.jpeg";
import AnalyticsChoice from "./AnalyticsChoice";

export default function HeroSection() {
  return (
    <section className="hero" id="top" aria-labelledby="headline" tabIndex={-1}>
      <div className="container intro">
        <div className="portrait">
          <img src={portrait} width="800" height="800" alt={profile.name} fetchpriority="high" />
        </div>
        <div className="intro-copy">
          <h1 id="headline">Hi, I’m <span>Sai Kumar.</span></h1>
          <p className="lead">
            I’m a full-stack engineer who builds distributed systems and AI tools for developers.
          </p>
          <p className="bio">
            I joined <a href="#turbohire">TurboHire</a> as a founding developer,
            built recruiting tools for web and mobile, and mentored four engineers.
            Today, I work directly with researchers at{" "}
            <a href="#exoduspoint">ExodusPoint</a> to turn their models into
            real-time applications.
          </p>
          <div className="actions">
            <a className="button primary" href="#work">
              View my work <FiArrowDown aria-hidden="true" />
            </a>
            <a className="profile-link" href={profile.github} target="_blank" rel="noreferrer">
              <FiGithub aria-hidden="true" />GitHub
            </a>
            <a className="profile-link" href={profile.linkedin} target="_blank" rel="noreferrer">
              <FiLinkedin aria-hidden="true" />LinkedIn
            </a>
          </div>
          <AnalyticsChoice />
        </div>
        <span className="location"><FiMapPin aria-hidden="true" />{profile.location}</span>
      </div>
    </section>
  );
}
