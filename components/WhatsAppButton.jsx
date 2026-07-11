import { FaWhatsapp } from "react-icons/fa";
import { site } from "../lib/site";

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${site.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-btn"
      aria-label="Escribinos por WhatsApp"
    >
      <FaWhatsapp />
    </a>
  );
}
