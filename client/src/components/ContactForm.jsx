/**
 * 📌 NOTE FOR BACKEND DEVELOPER:
 * --------------------------------
 * The frontend form sends a POST request to:
 *    POST http://localhost:5000/api/contact
 *
 * Payload format (JSON):
 * {
 *   name: "User's name",
 *   email: "user@example.com",
 *   message: "Their message goes here"
 * }
 *
 * Expected response:
 *  - 200 OK: Show success message on frontend
 *  - Any error (non-2xx): Show failure message on frontend
 *
 * Please ensure:
 *  ✔️ Endpoint is available at /api/contact
 *  ✔️ CORS is enabled (for localhost:5173 or the frontend host)
 *  ✔️ Respond with status codes accordingly
 *  ✔️ Optional: Save the data to DB or file
 */

import React, { useState, useRef, useEffect } from "react";
import "./ContactForm.css";

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null);
  const [show, setShow] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setShow(true);
    });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateEmail = email => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async e => {
    e.preventDefault();

    if (!validateEmail(formData.email)) {
      setStatus("Please enter a valid email address.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("✅ Thank you! We'll get back to you soon.");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("❌ Submission failed. Please try again.");
      }
    } catch (error) {
      setStatus("⚠️ Submission failed. Please check your connection.");
    }
  };

  return (
    <section
      ref={ref}
      className={`contact-form ${show ? "show" : ""}`}
    >
      <h2>SEND A MESSAGE</h2>
      <form onSubmit={handleSubmit} noValidate>
        {/* Inputs */}
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Your full name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="example@domain.com"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows="4"
          placeholder="Write your message here..."
          value={formData.message}
          onChange={handleChange}
          required
        />

        <button type="submit">Submit</button>
      </form>
      {status && <p className="status-message" role="alert">{status}</p>}
    </section>
  );
}
