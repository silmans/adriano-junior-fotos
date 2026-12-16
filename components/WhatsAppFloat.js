import { whatsappLink } from '../lib/data';

export default function WhatsAppFloat({ settings }) {
  return (
    <a
      className="wa-float"
      href={whatsappLink(
        settings,
        'Olá, Adriano! Vim pelo site e gostaria de conversar sobre um ensaio/casamento.'
      )}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar com Adriano Júnior no WhatsApp"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.16c-.24.68-1.4 1.3-1.93 1.35-.53.06-1.02.24-3.45-.72-2.92-1.15-4.75-4.15-4.9-4.34-.14-.2-1.16-1.55-1.16-2.96 0-1.4.73-2.09 1-2.38.26-.3.57-.37.76-.37h.55c.18 0 .42-.07.65.5.24.58.8 2 .87 2.14.07.15.12.32.02.51-.1.2-.15.32-.3.5-.14.17-.3.39-.43.52-.15.15-.3.31-.13.6.17.3.75 1.23 1.6 2 1.1.98 2.03 1.29 2.32 1.44.29.14.46.12.63-.08.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.15.27.1 1.68.79 1.97.94.29.14.48.22.55.34.07.13.07.75-.17 1.43Z" />
      </svg>
      <span>WhatsApp</span>
    </a>
  );
}
