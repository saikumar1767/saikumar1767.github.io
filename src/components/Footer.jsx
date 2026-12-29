import React from "react";
import { FiArrowUp } from "react-icons/fi";
import { profile } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="container">
      <span>{profile.name}</span>
      <a href="#top">Back to top <FiArrowUp aria-hidden="true" /></a>
    </footer>
  );
}
