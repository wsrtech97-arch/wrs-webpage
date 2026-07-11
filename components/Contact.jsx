"use client";

import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";

export default function Contact() {
  return (
    <section className="contact" id="contacto">
      <div className="container">
        <SectionTitle>Hablemos de tu Proyecto</SectionTitle>

        {/*
          Reemplazá "TU_FORM_ID" por el ID real que te da Formspree (gratis, sin backend).
          Guía: https://formspree.io -> crear formulario -> copiar el endpoint.
        */}
        <motion.form
          className="contact-form"
          action="https://formspree.io/f/TU_FORM_ID"
          method="POST"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="form-group">
            <label htmlFor="name">Nombre</label>
            <input type="text" id="name" name="name" required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" required />
          </div>
          <div className="form-group">
            <label htmlFor="message">Mensaje</label>
            <textarea id="message" name="message" required></textarea>
          </div>
          <button type="submit" className="btn">
            Enviar Mensaje
          </button>
          <p className="form-note">
            * Este formulario todavía no está conectado. Seguí la guía de despliegue para activarlo con Formspree (gratis).
          </p>
        </motion.form>
      </div>
    </section>
  );
}
