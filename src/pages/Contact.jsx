import { Button } from '@astryxdesign/core/Button';
import { Stack } from '@astryxdesign/core/Stack';
import { address, directions, phone, quoteLink } from '../business';

export default function Contact() {
  return (
    <section className="shell contact-layout" aria-labelledby="contact-title">
      <Stack className="contact-copy dark-surface" gap={3}>
        <h1 id="contact-title">Le të flasim për projektin tuaj.</h1>
        <p className="page-description">Na tregoni llojin e mobiljeve, qytetin dhe përmasat e përafërta.</p>
        <Stack className="actions" direction="horizontal" align="center" wrap="wrap" gap={2}>
          <Button href={quoteLink()} target="_blank" rel="noreferrer"
            label="Kërko ofertë në WhatsApp" variant="primary" size="lg" />
          <a className="text-link" href={phone.href}>{phone.label}</a>
        </Stack>
        <p className="contact-note">Në WhatsApp mund të bashkëngjitni foto ose skica.</p>
      </Stack>
      <figure className="contact-photo">
        <img src="/img/web/puna3.jpg" width="1680" height="1259" alt="Hyrja e punishtes Troi Furniture" />
        <figcaption className="visit">
          <h2>Ku na gjeni</h2>
          <p>{address}</p>
          <p>Nga e hëna deri të shtunën, 08:00 deri në 18:00.</p>
          <a className="text-link" href={directions} target="_blank" rel="noreferrer">Udhëzime në hartë</a>
        </figcaption>
      </figure>
    </section>
  );
}
