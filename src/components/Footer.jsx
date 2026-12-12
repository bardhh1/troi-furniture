import { Stack } from '@astryxdesign/core/Stack';
import { address, directions, phones } from '../business';
import { Logo } from './SiteSections';

export default function Footer() {
  return (
    <footer className="site-footer dark-surface">
      <Stack className="shell footer-inner" direction="horizontal" justify="between">
        <Stack className="footer-contact">
          <Logo />
          <a className="footer-address" href={directions} target="_blank" rel="noreferrer">{address}</a>
        </Stack>
        <Stack className="footer-contact">
          <p className="overline">Na telefono</p>
          {phones.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
        </Stack>
      </Stack>
    </footer>
  );
}
