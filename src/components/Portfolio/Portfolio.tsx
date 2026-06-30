"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import styles from "./Portfolio.module.css";

const FILTERS = ["All", "Web", "UI/UX", "Branding"];

const PROJECTS_DATA = [
  {
    id: 1,
    title: "Aura SaaS Platform",
    category: "UI/UX",
    image: "/portfolio-1.png",
  },
  {
    id: 2,
    title: "Nova eCommerce Hub",
    category: "Web",
    image: "/portfolio-2.png",
  },
  {
    id: 3,
    title: "Ignis Brand Identity",
    category: "Branding",
    image: "/portfolio-3.png",
  },
  {
    id: 4,
    title: "Vortex Mobile App",
    category: "UI/UX",
    image: "/portfolio-4.png",
  },
];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = activeFilter === "All"
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((project) => project.category === activeFilter);

  return (
    <section id="portfolio" className={styles.portfolio}>
      {/* Decorative Blob */}
      <div className={styles.decorBlob} />

      <div className={`container ${styles.container}`}>
        {/* Section Header */}
        <div className={styles.header}>
          <span className={styles.badge}>Portfolio</span>
          <h2 className={styles.title}>Featured Projects</h2>
          <p className={styles.subtitle}>
            Explore our curated projects displaying our design aesthetics and technical precision in digital products, brand engineering, and web applications.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className={styles.filterList}>
          {FILTERS.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`${styles.filterBtn} ${
                activeFilter === filter ? styles.activeFilter : ""
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className={styles.grid}>
          {filteredProjects.map((project) => (
            <div key={project.id} className={styles.card}>
              <div className={styles.imageWrapper}>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  style={{ objectFit: "cover" }}
                  priority={project.id <= 2}
                />
              </div>

              {/* Hover Details Overlay */}
              <div className={styles.overlay}>
                <div className={styles.info}>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{project.category}</span>
                    <h3 className={styles.cardTitle}>{project.title}</h3>
                  </div>
                  
                  <div className={styles.linkIcon} aria-label="View Project">
                    <ArrowUpRight size={22} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
