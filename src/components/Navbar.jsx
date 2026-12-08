import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Button } from '@astryxdesign/core/Button';
import { Stack } from '@astryxdesign/core/Stack';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const nav = useRef(null);

  useEffect(() => {
    if (open) nav.current.querySelector('a').focus();
  }, [open]);

  function closeOnEscape(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false);
      toggle.current.focus();
    }
  }

  return (
    <header className="site-header" onKeyDown={closeOnEscape}>
      <Stack className="shell header-inner" direction="horizontal" align="center" justify="between" gap={1}>
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <img src="/img/logo_no_bg_tiny.png" alt="" width="40" height="32" />
          Troi Furniture
        </Link>
        <nav ref={nav} id="site-nav" className={open ? 'site-nav open' : 'site-nav'} aria-label="Navigimi kryesor">
          <NavLink to="/" end onClick={() => setOpen(false)}>Kryefaqja</NavLink>
          <NavLink to="/gallery" onClick={() => setOpen(false)}>Projektet</NavLink>
          <NavLink to="/contact" onClick={() => setOpen(false)}>Kontakti</NavLink>
        </nav>
        <Button as={Link} href="/contact" className="header-quote" label="Kërko ofertë"
          variant="secondary" onClick={() => setOpen(false)} />
        <Button className="menu-toggle" type="button" ref={toggle}
          label={open ? 'Mbyll menunë' : 'Hap menunë'}
          aria-expanded={open} aria-controls="site-nav" isIconOnly
          icon={open ? <X size={21} /> : <Menu size={21} />}
          onClick={() => setOpen(!open)} />
      </Stack>
    </header>
  );
}
