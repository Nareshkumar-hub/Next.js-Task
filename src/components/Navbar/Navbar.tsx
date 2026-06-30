"use client";

import React, { useState, useEffect } from "react";
import { useTheme } from "@/context/ThemeContext";
import { Sun, Moon } from "lucide-react";
import styles from "./Navbar.module.css";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px", // Triggers active state when section takes up middle of viewport
      threshold: 0,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);
    
    NAV_ITEMS.forEach((item) => {
      const section = document.querySelector(item.href);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    if (href === "#home") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }

    const targetElement = document.querySelector(href);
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
    <>
      <header className={`${styles.navbar} ${isScrolled ? styles.scrolled : ""}`}>
        <div className={`container ${styles.container}`}>
          <a href="#home" onClick={(e) => handleLinkClick(e, "#home")} className={styles.logo}>
            <div className={styles.logoIcon} />
            AETHER
          </a>

          {/* Desktop Navigation */}
          <nav className={styles.navLinks}>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`${styles.navLink} ${
                  activeSection === item.href.substring(1) ? styles.activeLink : ""
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className={styles.actions}>
            <button
              onClick={toggleTheme}
              className={styles.toggleBtn}
              aria-label="Toggle dark/light theme"
            >
              {theme === "dark" ? (
                <Sun className={styles.toggleIcon} />
              ) : (
                <Moon className={styles.toggleIcon} />
              )}
            </button>
            
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, "#contact")}
              className={styles.ctaBtn}
            >
              Get In Touch
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`${styles.hamburger} ${isMobileMenuOpen ? styles.hamburgerActive : ""}`}
              aria-label="Toggle menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        className={`${styles.overlay} ${isMobileMenuOpen ? styles.overlayActive : ""}`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Mobile Navigation Drawer */}
      <div className={`${styles.mobileMenu} ${isMobileMenuOpen ? styles.mobileMenuActive : ""}`}>
        <nav className={styles.mobileNavLinks}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className={`${styles.mobileNavLink} ${
                activeSection === item.href.substring(1) ? styles.mobileActiveLink : ""
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.mobileActions}>
          <button onClick={toggleTheme} className={styles.toggleBtn}>
            {theme === "dark" ? (
              <>
                <Sun className={styles.toggleIcon} />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className={styles.toggleIcon} />
                <span>Dark Mode</span>
              </>
            )}
          </button>
          
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, "#contact")}
            className={styles.ctaBtn}
          >
            Get In Touch
          </a>
        </div>
      </div>
    </>
  );
}
