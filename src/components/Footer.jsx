import { Link } from 'react-router-dom';
import { Stack } from '@astryxdesign/core/Stack';
import { address, directions, phone, whatsapp } from '../business';

export default function Footer() {
  return (
    <footer className="site-footer">
      <Stack className="shell" gap={4}>
        <Stack className="footer-inner">
          <Stack gap={1}>
            <Link className="footer-brand" to="/">Troi Furniture</Link>
            <p>Mobilje me porosi në Ferizaj, Kosovë.</p>
          </Stack>
          <nav className="footer-links" aria-label="Lidhjet në fund të faqes">
            <Link to="/gallery">Projektet</Link>
            <a href={phone.href}>{phone.label}</a>
            <a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
            <a href={directions} target="_blank" rel="noreferrer">{address}</a>
          </nav>
        </Stack>
        <small className="footer-copy">© {new Date().getFullYear()} Troi Furniture</small>
      </Stack>
    </footer>
  );
}
