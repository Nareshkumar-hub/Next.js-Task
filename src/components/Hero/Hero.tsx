"use client";

import React from "react";
import { Sparkles, ArrowRight, Activity } from "lucide-react";
import styles from "./Hero.module.css";

export default function Hero() {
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
    <section id="home" className={styles.hero}>
      {/* Background visual components */}
      <div className={styles.background}>
        <div className={styles.mesh1} />
        <div className={styles.mesh2} />
        <div className={styles.grid} />
      </div>

      <div className={`container ${styles.container}`}>
        {/* Left text column */}
        <div className={styles.content}>
          <div className={styles.badge}>
            <Sparkles className={styles.badgeIcon} size={14} />
            <span>Premium Web Agency</span>
            <div className={styles.badgeDot} />
          </div>
          
          <h1 className={styles.title}>
            We Craft <br />
            <span className="gradient-text">Digital Masterpieces</span>
          </h1>
          
          <p className={styles.description}>
            We combine high-end aesthetics with cutting-edge technologies to design, build, and launch websites that leave lasting impressions and scale your business.
          </p>

          <div className={styles.ctas}>
            <a
              href="#portfolio"
              onClick={(e) => handleScrollTo(e, "#portfolio")}
              className={styles.btnPrimary}
            >
              Explore Our Work
              <ArrowRight style={{ marginLeft: "0.5rem" }} size={18} />
            </a>
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, "#contact")}
              className={styles.btnSecondary}
            >
              Let&apos;s Talk
            </a>
          </div>

          <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.statValue}>120+</span>
              <span className={styles.statLabel}>Completed Projects</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statValue}>99%</span>
              <span className={styles.statLabel}>Client Satisfaction</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statValue}>15+</span>
              <span className={styles.statLabel}>Digital Awards</span>
            </div>
          </div>
        </div>

        {/* Right floating visualization */}
        <div className={styles.visual}>
          <div className={styles.ring1} />
          <div className={styles.ring2} />
          <div className={styles.sphere} />
          
          <div className={styles.glassCard}>
            <div className={styles.cardTop}>
              <div className={styles.cardIcon}>
                <Activity size={24} />
              </div>
              <div className={styles.cardChip} />
            </div>

            <div className={styles.cardContent}>
              <span className={styles.cardLabel}>Next-Gen Product</span>
              <span className={styles.cardName}>Aether.OS Workspace</span>
            </div>

            <div className={styles.cardFooter}>
              <span className={styles.cardPrice}>$29.00 / mo</span>
              <span className={styles.cardLabel}>v1.4.0</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
