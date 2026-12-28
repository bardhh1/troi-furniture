import { Stack } from '@astryxdesign/core/Stack';
import { useLocation } from 'react-router-dom';
import { Logo, Action, ContactLinks } from './SiteSections';
export default function Footer() {
  const { pathname } = useLocation();
  const contact = pathname === '/contact';
  const compact = contact || pathname === '/faleminderit';
  return (
    <footer className={'studio-footer' + (compact ? ' compact-footer' : '')}>
      {!compact && (
        <Stack className="footer-offer">
          <h2>
            Flasim për <em>projektin?</em>
          </h2>
          <Action to="/contact#oferta" pill>
            Kërko ofertë
          </Action>
        </Stack>
      )}
      <Stack className="footer-base">
        <Logo footer />
        {contact ? (
          <Stack className="footer-links">
            <Action to="/mobiljet">Mobiljet</Action>
            <Action to="/procesi">Procesi</Action>
          </Stack>
        ) : (
          <ContactLinks className="footer-links" />
        )}
      </Stack>
    </footer>
  );
}
