import Icons from './Icons';
import { CONTACT_INFO } from '../data/siteData';
import './WhatsAppButton.css';

export default function WhatsAppButton({ settings }) {
  const rawPhone = settings?.whatsapp || CONTACT_INFO.whatsapp || '050-123-4567';
  const cleanPhone = rawPhone.replace(/\D/g, '');
  const formattedPhone = cleanPhone.startsWith('0') ? '972' + cleanPhone.slice(1) : cleanPhone;

  return (
    <a
      href={`https://wa.me/${formattedPhone}`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-fab"
      aria-label="שלח הודעה בוואטסאפ"
      id="whatsapp-button"
    >
      {Icons.whatsapp(28)}
    </a>
  );
}
