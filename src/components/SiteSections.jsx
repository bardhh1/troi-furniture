import { Button } from '@astryxdesign/core/Button';
import { Stack } from '@astryxdesign/core/Stack';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Logo() {
  return (
    <Link className="brand" to="/" aria-label="Troi Furniture, kryefaqja">
      <img className="brand-symbol" src="/img/concept/troi-symbol.png" width="332" height="256" alt="" />
      <img className="brand-wordmark" src="/img/concept/troi-wordmark.png" width="628" height="132" alt="" />
    </Link>
  );
}

export function Cta({ label, to, tone = 'gold', className = '' }) {
  return (
    <Button as={Link} href={to} variant="primary" label={label} className={`site-cta cta-${tone} ${className}`}
      endContent={<ArrowUpRight size={14} aria-hidden="true" />} />
  );
}

export function PageIntro({ label, title, children }) {
  return (
    <section className="page-intro dark-surface" aria-labelledby="page-title">
      <Stack className="shell page-intro-content">
        <p className="overline">{label}</p>
        <h1 id="page-title">{title}</h1>
        <p className="intro-description">{children}</p>
      </Stack>
    </section>
  );
}

export function StartProject() {
  return (
    <section className="start-project" aria-labelledby="start-project-title">
      <Stack className="shell start-project-inner" direction="horizontal" align="center" justify="between" data-scroll-reveal="">
        <h2 id="start-project-title">Ta nisim projektin tënd.</h2>
        <Cta tone="dark" to="/contact" label="Kontakto Troi Furniture" />
      </Stack>
    </section>
  );
}
