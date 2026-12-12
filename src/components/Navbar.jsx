import { NavLink } from 'react-router-dom';
import { Stack } from '@astryxdesign/core/Stack';
import { Cta, Logo } from './SiteSections';

export default function Navbar() {
  return (
    <header className="site-header">
      <Stack className="shell header-inner" direction="horizontal" align="center" justify="between">
        <Logo />
        <nav className="site-nav" aria-label="Navigimi kryesor">
          <NavLink to="/mobiljet">Mobiljet</NavLink>
          <NavLink to="/procesi">Procesi</NavLink>
          <NavLink to="/contact">Kontakt</NavLink>
        </nav>
        <Stack className="header-action" align="end">
          <Cta className="header-quote" to="/contact#oferta" label="Kërko ofertë" />
        </Stack>
      </Stack>
    </header>
  );
}
