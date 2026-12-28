import { useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { Stack } from '@astryxdesign/core/Stack';
import StudioIcon from '../components/StudioIcon';
import { Photo, Action, ContactLinks } from '../components/SiteSections';
import { furniture } from '../catalog';
import { whatsapp } from '../business';

const choices = [...furniture.map((item) => item.label), 'Disa hapësira'];
export default function Contact() {
  const [params] = useSearchParams();
  const [category, setCategory] = useState(
    choices.includes(params.get('lloji')) ? params.get('lloji') : '',
  );
  const location = useLocation();
  const [pickerKey, setPickerKey] = useState(null);
  const picking = pickerKey === location.key;
  const [selection, setSelection] = useState('');
  const [file, setFile] = useState(null);
  const [draft, setDraft] = useState('');
  const navigate = useNavigate();
  async function prepare(event) {
    event.preventDefault();
    if (!category) {
      openPicker();
      return;
    }
    const fields = new FormData(event.currentTarget);
    const lines = [
      'Përshëndetje! Po kërkoj një ofertë.',
      'Emri: ' + fields.get('name'),
      'Telefoni: ' + fields.get('phone'),
      'Qyteti: ' + fields.get('city'),
      'Lloji: ' + category,
      fields.get('notes'),
    ];
    if (file) lines.push('Bashkëngjitje: ' + file.name);
    const url = whatsapp + '?text=' + encodeURIComponent(lines.filter(Boolean).join('\n'));
    if (file && navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file], text: lines.filter(Boolean).join('\n') });
        setDraft(url);
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    setDraft(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  }
  function openPicker() {
    setSelection(category || choices[0]);
    setPickerKey(location.key);
    window.scrollTo(0, 0);
  }
  function finishPicker() {
    if (category !== selection) setDraft('');
    setCategory(selection);
    closePicker();
  }
  function closePicker() {
    setPickerKey(null);
    requestAnimationFrame(() => document.getElementById('category-button')?.focus());
  }
  return (
    <>
      {picking && (
        <section
          className="category-picker"
          onKeyDown={(event) => {
            if (event.key === 'Escape') closePicker();
          }}
        >
          <h2>
            Kërko <em>ofertë</em>
          </h2>
          <Stack className="field">
            <b>Lloji i mobiljeve</b>
            <button type="button" data-placeholder="" onClick={closePicker}>
              Zgjidhni kategorinë <StudioIcon name="chevron" size={18} />
            </button>
          </Stack>
          <fieldset className="option-list" aria-label="Zgjidhni kategorinë">
            {choices.map((label) => (
              <label className="option-row" key={label}>
                <b>{label}</b>
                <input
                  type="radio"
                  name="category"
                  autoFocus={selection === label}
                  checked={selection === label}
                  onChange={() => setSelection(label)}
                />
              </label>
            ))}
          </fieldset>
          <button className="pill" onClick={finishPicker}>
            <b>Vazhdo</b>
            <StudioIcon />
          </button>
        </section>
      )}
      <section className="contact-split" hidden={picking}>
        <Stack className="contact-intro">
          <h1>
            Flasim për <em>projektin?</em>
          </h1>
          <p>
            Na telefononi ose lini të dhënat tuaja. Ju telefonojmë për të biseduar rreth projektit
            dhe për të caktuar një takim në Ferizaj.
          </p>
          <ContactLinks className="contact-links" />
          <Photo src="/img/concept/oak-wardrobe.jpg" alt="Garderobë në lis" />
        </Stack>
        <form className="enquiry" id="oferta" onSubmit={prepare} onChange={() => setDraft('')}>
          <h2>
            Kërko <em>ofertë</em>
          </h2>
          <Stack className="field-pair">
            <label className="field">
              <b>Emri dhe mbiemri</b>
              <input name="name" autoComplete="name" placeholder="Emri juaj" required />
            </label>
            <label className="field">
              <b>Telefoni</b>
              <input name="phone" type="tel" autoComplete="tel" placeholder="+383" required />
            </label>
          </Stack>
          <label className="field">
            <b>Qyteti</b>
            <input
              name="city"
              autoComplete="address-level2"
              placeholder="Ku ndodhet hapësira?"
              required
            />
          </label>
          <Stack className="field">
            <b id="category-label">Lloji i mobiljeve</b>
            <button
              type="button"
              id="category-button"
              data-placeholder={category ? undefined : ''}
              aria-labelledby="category-label category-button"
              onClick={openPicker}
            >
              {category || 'Zgjidhni kategorinë'}
              <StudioIcon name="chevron" size={18} />
            </button>
          </Stack>
          <label className="field message-field">
            <b>Përshkrimi i projektit</b>
            <textarea name="notes" rows={1} placeholder="Çfarë keni në mendje?" />
          </label>
          <label className="attachment">
            <StudioIcon name="plus" size={18} />
            <b>{file?.name || 'Bashkëngjitni foto ose skicë'}</b>
            <small>(opsionale)</small>
            <input
              type="file"
              accept="image/*,.pdf"
              onChange={(event) => setFile(event.target.files[0])}
            />
          </label>
          {file && (
            <p>
              {navigator.canShare?.({ files: [file] })
                ? 'Zgjidhni WhatsApp dhe dërgojeni te Troi Furniture, +383 48 884 220.'
                : 'Kur të hapet WhatsApp, bashkëngjitni skedarin “' + file.name + '” në bisedë.'}
            </p>
          )}
          <button type="submit" className="pill">
            <b>Dërgo kërkesën</b>
            <StudioIcon />
          </button>
          {draft && (
            <Stack className="send-confirmation" role="status">
              <p>Dërgojeni mesazhin në WhatsApp, pastaj konfirmoni këtu.</p>
              <Action href={draft}>Hap WhatsApp</Action>
              <button className="pill" type="button" onClick={() => navigate('/faleminderit')}>
                <b>E dërgova kërkesën</b>
              </button>
            </Stack>
          )}
        </form>
      </section>
    </>
  );
}
