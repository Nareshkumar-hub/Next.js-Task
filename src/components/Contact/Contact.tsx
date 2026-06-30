"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Check, Send } from "lucide-react";
import styles from "./Contact.module.css";

interface FormFields {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function Contact() {
  const [fields, setFields] = useState<FormFields>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [focusStates, setFocusStates] = useState<{ [key in keyof FormFields]?: boolean }>({});
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    
    if (fields.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters.";
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(fields.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }
    
    if (fields.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    
    // Clear error on change
    if (errors[name as keyof FormFields]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleFocus = (name: keyof FormFields) => {
    setFocusStates((prev) => ({ ...prev, [name]: true }));
  };

  const handleBlur = (name: keyof FormFields) => {
    setFocusStates((prev) => ({ ...prev, [name]: false }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSending(true);

    // Simulate API request
    setTimeout(() => {
      setIsSending(false);
      setIsSuccess(true);
      setFields({ name: "", email: "", message: "" });
    }, 1500);
  };

  const isLabelActive = (name: keyof FormFields) => {
    return focusStates[name] || fields[name].length > 0;
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.decorBlob} />

      <div className={`container ${styles.container}`}>
        {/* Left Column: Info & Details */}
        <div className={styles.infoColumn}>
          <div className={styles.header}>
            <span className={styles.badge}>Get in Touch</span>
            <h2 className={styles.title}>Let&apos;s Build Something Epic</h2>
            <p className={styles.subtitle}>
              Have a project in mind, want to collaborate, or just curious about our process? Send us a message and our team will get back to you shortly.
            </p>
          </div>

          <div className={styles.detailsList}>
            <div className={styles.detailItem}>
              <div className={styles.iconWrapper}>
                <Mail size={20} />
              </div>
              <div className={styles.detailText}>
                <span className={styles.detailLabel}>Email Us</span>
                <span className={styles.detailValue}>hello@aetherstudio.com</span>
              </div>
            </div>

            <div className={styles.detailItem}>
              <div className={styles.iconWrapper}>
                <Phone size={20} />
              </div>
              <div className={styles.detailText}>
                <span className={styles.detailLabel}>Call Us</span>
                <span className={styles.detailValue}>+1 (555) 019-2834</span>
              </div>
            </div>

            <div className={styles.detailItem}>
              <div className={styles.iconWrapper}>
                <MapPin size={20} />
              </div>
              <div className={styles.detailText}>
                <span className={styles.detailLabel}>Visit Us</span>
                <span className={styles.detailValue}>452 Silicon Boulevard, San Francisco, CA</span>
              </div>
            </div>
          </div>

          <div className={styles.socials}>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="GitHub">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Twitter">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
          </div>
        </div>

        {/* Right Column: Form Container */}
        <div className={styles.formColumn}>
          <div className={styles.formGlow} />

          {!isSuccess ? (
            <form onSubmit={handleSubmit} className={styles.form} noValidate>
              {/* Name Input */}
              <div className={styles.inputGroup}>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={fields.name}
                  onChange={handleChange}
                  onFocus={() => handleFocus("name")}
                  onBlur={() => handleBlur("name")}
                  className={`${styles.input} ${errors.name ? styles.inputError : ""}`}
                  required
                />
                <label
                  htmlFor="name"
                  className={`${styles.label} ${isLabelActive("name") ? styles.labelActive : ""} ${
                    errors.name && isLabelActive("name") ? styles.labelActiveError : ""
                  }`}
                >
                  Your Name
                </label>
                {errors.name && <span className={styles.errorMsg}>{errors.name}</span>}
              </div>

              {/* Email Input */}
              <div className={styles.inputGroup}>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={fields.email}
                  onChange={handleChange}
                  onFocus={() => handleFocus("email")}
                  onBlur={() => handleBlur("email")}
                  className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
                  required
                />
                <label
                  htmlFor="email"
                  className={`${styles.label} ${isLabelActive("email") ? styles.labelActive : ""} ${
                    errors.email && isLabelActive("email") ? styles.labelActiveError : ""
                  }`}
                >
                  Your Email
                </label>
                {errors.email && <span className={styles.errorMsg}>{errors.email}</span>}
              </div>

              {/* Message Input */}
              <div className={styles.inputGroup}>
                <textarea
                  id="message"
                  name="message"
                  value={fields.message}
                  onChange={handleChange}
                  onFocus={() => handleFocus("message")}
                  onBlur={() => handleBlur("message")}
                  className={`${styles.textarea} ${errors.message ? styles.inputError : ""}`}
                  required
                />
                <label
                  htmlFor="message"
                  className={`${styles.label} ${styles.textareaLabel} ${
                    isLabelActive("message") ? styles.labelActive : ""
                  } ${errors.message && isLabelActive("message") ? styles.labelActiveError : ""}`}
                >
                  Your Message
                </label>
                {errors.message && <span className={styles.errorMsg}>{errors.message}</span>}
              </div>

              {/* Submit Button */}
              <button type="submit" disabled={isSending} className={styles.submitBtn}>
                {isSending ? (
                  <>
                    <div className={styles.spinner} />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            /* Success View */
            <div className={styles.successContainer}>
              <div className={styles.successIconWrapper}>
                <Check size={36} />
              </div>
              <h3 className={styles.successTitle}>Message Sent!</h3>
              <p className={styles.successText}>
                Thank you for reaching out to AETHER Studio. We have received your inquiry and will respond within 24 hours.
              </p>
              <button onClick={() => setIsSuccess(false)} className={styles.successBtn}>
                Send Another Message
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
