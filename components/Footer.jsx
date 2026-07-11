import { PiPhoneDuotone, PiEnvelopeDuotone, PiMapPinDuotone } from "react-icons/pi";
import { FaInstagram, FaLinkedin, FaFacebook, FaYoutube } from "react-icons/fa";
import { site } from "../lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contacto-footer">
      <div className="container footer-grid">
        <div>
          <h5 className="footer-heading">Contacto</h5>
          <p className="footer-line">
            <PiPhoneDuotone aria-hidden="true" /> {site.phone}
          </p>
          <p className="footer-line">
            <PiEnvelopeDuotone aria-hidden="true" /> {site.email}
          </p>
          <p className="footer-line">
            <PiMapPinDuotone aria-hidden="true" /> {site.location}
          </p>
        </div>

        <div className="footer-center">
          <h5 className="footer-heading">{site.brand}</h5>
          <p className="footer-copy">© {year} {site.brand}. Todos los derechos reservados.</p>
        </div>

        <div className="footer-social">
          <a href={site.social.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer">
            <FaInstagram />
          </a>
          <a href={site.social.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
            <FaLinkedin />
          </a>
          <a href={site.social.facebook} aria-label="Facebook" target="_blank" rel="noopener noreferrer">
            <FaFacebook />
          </a>
          <a href={site.social.youtube} aria-label="YouTube" target="_blank" rel="noopener noreferrer">
            <FaYoutube />
          </a>
        </div>
      </div>
    </footer>
  );
}
