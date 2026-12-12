import React from 'react';
import { MessageCircle } from 'lucide-react';
import { STUDIO_WHATSAPP_URL } from '../../config/contactConfig';
import './WhatsAppButton.css';

const WhatsAppButton = () => {
  return (
    <a
      href={STUDIO_WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float-btn"
      aria-label="WhatsApp Studio"
    >
      <span className="whatsapp-float-dot" aria-hidden="true" />
      <MessageCircle size={17} strokeWidth={2.2} aria-hidden="true" />
      <span className="whatsapp-float-label">WhatsApp Studio</span>
    </a>
  );
};

export default WhatsAppButton;
