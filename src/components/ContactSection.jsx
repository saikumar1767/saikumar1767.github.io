import { analytics } from "../analytics.mjs";
import React, { useRef, useState } from "react";
import { FiFileText, FiGithub, FiLinkedin, FiMail, FiSend } from "react-icons/fi";
import { profile } from "../data/portfolioData";

export default function ContactSection() {
  const pending = useRef(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  async function sendEmail(event) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!data.get("name").trim() || data.get("message").trim().length < 10) {
      setStatus("Please enter your name and a message of at least 10 characters.");
      return;
    }

    pending.current = true;
    setSending(true);
    setStatus("");
    try {
      const { sendForm } = await import("emailjs-com");
      await sendForm("service_7b5a4tm", "template_qx6wzdc", form, "T_e__wGnTcvDBY_aN");
      form.reset();
      analytics?.contactResult(true);
      setStatus("Thanks, your message was sent.");
    } catch {
      analytics?.contactResult(false);
      setStatus("Your message didn’t go through. Please try again or use the email link.");
    } finally {
      pending.current = false;
      setSending(false);
    }
  }

  return (
    <section id="contact" className="tint" tabIndex={-1} aria-labelledby="contact-title">
      <div className="contact-panel container section">
        <div>
          <h2 id="contact-title">Contact</h2>
          <p>
            I’m looking for Forward Deployed Engineer (FDE) and AI Software
            Engineer roles. I want to work alongside customers, integrate AI
            into the tools they already use and measure what improves after launch.
          </p>
          <div className="contact-links">
            <a href={`mailto:${profile.email}`} className="contact-links__item">
              <FiMail aria-hidden="true" />{profile.email}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-links__item">
              <FiLinkedin aria-hidden="true" />LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="contact-links__item">
              <FiGithub aria-hidden="true" />GitHub
            </a>
            <a href={profile.resumeHref} target="_blank" rel="noreferrer" className="contact-links__item">
              <FiFileText aria-hidden="true" />Résumé
            </a>
          </div>
        </div>
        <form id="contact-form" className="contact-form" onSubmit={sendEmail} method="post">
          <label className="field-group">
            Name
            <input name="name" autoComplete="name" className="field-input" required
              readOnly={sending} maxLength={120} />
          </label>
          <label className="field-group">
            Email
            <input name="email" autoComplete="email" type="email" className="field-input"
              placeholder="name@example.com" required readOnly={sending} maxLength={254} />
          </label>
          <label className="field-group">
            Message
            <textarea name="message" rows="4" className="field-input" required
              placeholder="Tell me about the team, role or project."
              minLength={10} maxLength={1000} readOnly={sending} />
          </label>
          <button type="submit" className="button primary" disabled={sending}>
            {sending ? "Sending…" : "Send message"} <FiSend aria-hidden="true" />
          </button>
          <div role="status">{status}</div>
        </form>
      </div>
    </section>
  );
}
