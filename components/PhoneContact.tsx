import { PHONE_LABEL, PHONE_TEL, WHATSAPP } from '@/lib/data';

const icon = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;
const handset = 'M8.6 7.6c.3-.6.9-.7 1.300-.1l1.100 1.700c.200.300.100.700-.200 1l-.600.700c.800 1.600 2 2.800 3.600 3.600l.700-.600c.300-.300.700-.300 1-.200l1.700 1.100c.600.400.500 1-.100 1.300-1 .700-2.300.800-3.500.300-2.600-1.100-4.700-3.200-5.800-5.800-.400-1.100-.100-2.200.800-3z';

/** El mismo número, dos maneras de llegar: WhatsApp directo o llamada. */
export default function PhoneContact() {
  return (
    <div className="phone">
      <p className="phone__n">{PHONE_LABEL}</p>
      <div className="phone__actions">
        <a className="btn btn--red" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
          <svg {...icon}><path d="M3 21l1.600-4.700A9 9 0 1 1 8 19.600L3 21z" /><path d={handset} /></svg>
          WhatsApp
        </a>
        <a className="btn btn--line" href={PHONE_TEL} aria-label={`Llamar al ${PHONE_LABEL}`}>
          <svg {...icon}><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>
          Llamar
        </a>
      </div>
    </div>
  );
}
