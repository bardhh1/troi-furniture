import { Stack } from '@astryxdesign/core/Stack';
import StudioIcon from './StudioIcon';
import { Link } from 'react-router-dom';
import { directions, phone } from '../business';

export function Logo({ footer = false }) {
  return (
    <Link
      className={footer ? 'footer-logo' : 'mast-logo'}
      to="/"
      aria-label="Troi Furniture, kryefaqja"
    />
  );
}

export function Action({ children, to, href, pill, icon }) {
  const Tag = href ? 'a' : Link;
  return (
    <Tag {...(href ? { href } : { to })} className={pill ? 'pill' : 'text-action'}>
      <b>{children}</b>
      <StudioIcon name={icon} />
    </Tag>
  );
}

export function ContactLinks({ className }) {
  return (
    <Stack className={className}>
      <Action href={phone.href}>Na telefononi</Action>
      <Action href={directions}>Hap hartën</Action>
    </Stack>
  );
}

// Use the same cover positioning and pixel rounding as Paper’s photo layers.
export function Photo({ src, alt, className }) {
  return (
    <figure
      className={className}
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      style={{ backgroundImage: 'url(' + src + ')' }}
    />
  );
}

export function Card({ label, image, to, id }) {
  return (
    <Link className="card" to={to} id={id} data-scroll-reveal="">
      <Photo src={image} />
      <Stack className="card-caption-new">
        <strong>{label}</strong>
        <StudioIcon size={26} />
      </Stack>
    </Link>
  );
}
