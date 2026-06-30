"use client";

import React from "react";
import { Layers, Monitor, Compass, Megaphone } from "lucide-react";
import styles from "./Services.module.css";

const SERVICES_DATA = [
  {
    icon: <Layers size={26} />,
    title: "UI/UX Design",
    description: "Creating visually stunning, user-centric interfaces. We design intuitive user flows, detailed wireframes, and interactive prototypes.",
  },
  {
    icon: <Monitor size={26} />,
    title: "Web Development",
    description: "Building fast, SEO-optimized, responsive websites using React, Next.js, and modern technologies. Engineered for speed and accessibility.",
  },
  {
    icon: <Compass size={26} />,
    title: "Branding",
    description: "Crafting memorable brand identities. From logos and design systems to typography and visual assets that speak your brand's truth.",
  },
  {
    icon: <Megaphone size={26} />,
    title: "Digital Marketing",
    description: "Scaling your online presence. We implement targeted SEO strategies and data-driven marketing campaigns to drive conversion rates.",
  },
];

export default function Services() {
  return (
    <section id="services" className={styles.services}>
      {/* Decorative background element */}
      <div className={styles.decorBlob} />

      <div className={`container ${styles.container}`}>
        {/* Section Header */}
        <div className={styles.header}>
          <span className={styles.badge}>Services</span>
          <h2 className={styles.title}>Our Creative Expertise</h2>
          <p className={styles.subtitle}>
            We provide full-spectrum digital design and development services to elevate your brand and build highly engaging online products.
          </p>
        </div>

        {/* Services Grid */}
        <div className={styles.grid}>
          {SERVICES_DATA.map((service, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.cardGlow} />
              
              <div className={styles.iconWrapper}>
                {service.icon}
              </div>
              
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDesc}>{service.description}</p>
              
              <div className={styles.cardDecor} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
