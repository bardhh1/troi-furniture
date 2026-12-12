import { useState } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { Stack } from '@astryxdesign/core/Stack';
import { TextArea } from '@astryxdesign/core/TextArea';
import { TextInput } from '@astryxdesign/core/TextInput';
import { ArrowUpRight } from 'lucide-react';
import { address, directions, phones, whatsapp } from '../business';
import { PageIntro } from '../components/SiteSections';

const furnitureTypes = ['Kuzhina', 'Garderoba', 'Dhoma gjumi', 'Komoda TV', 'Paradhoma', 'Tjetër'];

function QuoteForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const validPhone = /^\+?[\d\s().-]+$/.test(phone.trim()) && phone.replace(/\D/g, '').length >= 6;

  function submit(event) {
    event.preventDefault();
    setSubmitted(true);
    if (!name.trim() || !validPhone) return;
    const type = new FormData(event.currentTarget).get('type');
    const message = [
      'Përshëndetje! Do të doja një ofertë për mobilje me porosi.',
      `Emri dhe mbiemri: ${name.trim()}`,
      `Numri i telefonit: ${phone.trim()}`,
      `Lloji i mobiljeve: ${type}`,
      `Detajet e projektit: ${details.trim()}`,
    ].join('\n\n');
    window.location.assign(`${whatsapp}?text=${encodeURIComponent(message)}`);
  }

  return (
    <form id="oferta" className="quote-form surface-muted" aria-labelledby="quote-title" onSubmit={submit}>
      <h2 id="quote-title">Kërko ofertë</h2>
      <TextInput label="Emri dhe mbiemri" placeholder="Shkruaj emrin" value={name} onChange={setName}
        containerClassName="quote-field" controlClassName="quote-control" isRequired autoComplete="name"
        status={submitted && !name.trim() ? { type: 'error', message: 'Shkruaj emrin dhe mbiemrin.' } : undefined} />
      <TextInput label="Numri i telefonit" placeholder="+383" value={phone} onChange={setPhone}
        containerClassName="quote-field" controlClassName="quote-control" isRequired type="tel" autoComplete="tel"
        status={submitted && !validPhone ? { type: 'error', message: 'Shkruaj një numër telefoni të vlefshëm.' } : undefined} />
      <label className="quote-select">
        Lloji i mobiljeve
        <select name="type" defaultValue="" required>
          <option value="" disabled>Zgjidh llojin e projektit</option>
          {furnitureTypes.map((type) => <option key={type}>{type}</option>)}
        </select>
      </label>
      <TextArea label="Detajet e projektit" value={details} onChange={setDetails}
        containerClassName="quote-field" controlClassName="quote-control"
        placeholder="Na trego çfarë të duhet dhe ku ndodhet hapësira." />
      <Button className="site-cta cta-dark" type="submit" label="Dërgo kërkesën"
        endContent={<ArrowUpRight size={14} aria-hidden="true" />} />
    </form>
  );
}

export default function Contact() {
  return (
    <>
      <PageIntro label="Kontakt" title="Ta nisim projektin.">
        Na trego çfarë ke në mendje. Të kontaktojmë për detajet dhe për të caktuar takimin.
      </PageIntro>
      <section className="shell contact-layout" aria-label="Telefoni dhe kërkesa për ofertë">
        <Stack className="contact-details">
          <h2>Na telefono</h2>
          {phones.map(({ href, label }) => (
            <a className="phone-link" key={href} href={href}>{label}<ArrowUpRight size={18} aria-hidden="true" /></a>
          ))}
          <Stack className="contact-address">
            <p className="overline">Takohemi në Ferizaj</p>
            <a href={directions} target="_blank" rel="noreferrer">{address}</a>
          </Stack>
        </Stack>
        <QuoteForm />
      </section>
    </>
  );
}
