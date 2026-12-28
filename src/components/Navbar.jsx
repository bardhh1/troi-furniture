import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import StudioIcon from './StudioIcon';
import { Stack } from '@astryxdesign/core/Stack';
import { Photo, Action, ContactLinks, Logo } from './SiteSections';

const links = [
  ['/', 'Kryefaqja'],
  ['/mobiljet', 'Mobiljet'],
  ['/procesi', 'Procesi'],
  ['/contact', 'Kontakt'],
];
function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  useEffect(() => {
    if (!open) return;
    function close(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    const desktop = matchMedia('(min-width: 52.01rem)');
    const resize = () => {
      if (desktop.matches) setOpen(false);
    };
    window.addEventListener('keydown', close);
    desktop.addEventListener('change', resize);
    return () => {
      window.removeEventListener('keydown', close);
      desktop.removeEventListener('change', resize);
    };
  }, [open]);
  return (
    <>
      <header className="masthead">
        <Logo />
        <nav className="primary-links" aria-label="Navigimi kryesor">
          {links.map(([to, label]) => (
            <NavLink to={to} key={to} end={to === '/'}>
              {label}
            </NavLink>
          ))}
        </nav>
        <Stack className="quote-slot">
          <Action to="/contact#oferta" pill>
            Kërko ofertë
          </Action>
        </Stack>
        <button
          className="menu-toggle"
          ref={toggle}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          <b>{open ? 'Mbyll' : 'Menu'}</b>
          <StudioIcon name={open ? 'close' : 'menu'} size={24} />
        </button>
      </header>
      {open && (
        <nav id="mobile-menu" className="mobile-menu" aria-label="Menuja">
          {links.map(([to, label]) => (
            <NavLink to={to} end={to === '/'} className="menu-row" key={to}>
              <b>{label}</b>
              <StudioIcon size={22} />
            </NavLink>
          ))}
          <Stack className="menu-quote">
            <Action to="/contact#oferta" pill>
              Kërko ofertë
            </Action>
          </Stack>
          <Link to="/mobiljet/kuzhina" aria-label="Kuzhina">
            <Photo className="menu-photo" src="/img/concept/island.jpg" alt="" />
          </Link>
          <ContactLinks className="menu-contact" />
        </nav>
      )}
    </>
  );
}
export default function Navbar() {
  const location = useLocation();
  return <Header key={location.key} />;
}
