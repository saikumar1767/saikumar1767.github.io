import AnalyticsChoice from "./AnalyticsChoice";
import React from "react";
import { FiArrowUp } from "react-icons/fi";
import { profile } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="container">
      <div>{profile.name}<AnalyticsChoice footer /></div>
      <a href="#top">Back to top <FiArrowUp aria-hidden="true" /></a>
    </footer>
  );
}
