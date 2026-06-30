"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    
    setSubscribed(true);
    setEmail("");
    setTimeout(() => {
      setSubscribed(false);
    }, 3000);
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, selector: string) => {
    e.preventDefault();
    if (selector === "#home") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }

    const targetElement = document.querySelector(selector);
    if (targetElement) {
      const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - 70;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        {/* Logo and Description */}
        <div className={styles.logoCol}>
          <a href="#home" onClick={(e) => handleScrollTo(e, "#home")} className={styles.logo}>
            <div className={styles.logoIcon} />
            AETHER
          </a>
          <p className={styles.desc}>
            A premium design agency delivering high-performance web applications and gorgeous digital interfaces.
          </p>
        </div>

        {/* Quick Navigation Links */}
        <div className={styles.linksCol}>
          <span className={styles.colTitle}>Navigation</span>
          <div className={styles.linksList}>
            <a href="#home" onClick={(e) => handleScrollTo(e, "#home")} className={styles.link}>
              Home
            </a>
            <a href="#services" onClick={(e) => handleScrollTo(e, "#services")} className={styles.link}>
              Services
            </a>
            <a href="#portfolio" onClick={(e) => handleScrollTo(e, "#portfolio")} className={styles.link}>
              Portfolio
            </a>
            <a href="#contact" onClick={(e) => handleScrollTo(e, "#contact")} className={styles.link}>
              Contact
            </a>
          </div>
        </div>

        {/* Services Links */}
        <div className={styles.linksCol}>
          <span className={styles.colTitle}>Services</span>
          <div className={styles.linksList}>
            <span className={styles.link}>UI/UX Design</span>
            <span className={styles.link}>Web Development</span>
            <span className={styles.link}>Branding Identity</span>
            <span className={styles.link}>Digital Marketing</span>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className={styles.newsletterCol}>
          <span className={styles.colTitle}>Stay Updated</span>
          <p className={styles.newsletterText}>
            Subscribe to our newsletter to receive visual design inspirations, tips, and studio updates.
          </p>
          <form onSubmit={handleSubscribe} className={styles.newsletterForm}>
            <input
              type="email"
              placeholder={subscribed ? "Thank you!" : "Your email address"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={subscribed}
              className={styles.input}
              required
            />
            <button type="submit" aria-label="Subscribe" className={styles.submitBtn}>
              <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Copyright & Legal Info */}
      <div className={`container ${styles.bottom}`}>
        <span className={styles.copyright}>
          &copy; {new Date().getFullYear()} AETHER Studio. All rights reserved.
        </span>
        <div className={styles.legalLinks}>
          <a href="#" className={styles.legalLink}>Privacy Policy</a>
          <a href="#" className={styles.legalLink}>Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
