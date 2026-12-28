import { useState } from 'react';
import { Stack } from '@astryxdesign/core/Stack';
import StudioIcon from '../components/StudioIcon';
import { Action, Card } from '../components/SiteSections';
import { furniture } from '../catalog';

export default function Home() {
  const [slide, setSlide] = useState(0);
  const item = furniture[slide];
  function move(offset) {
    setSlide((current) => (current + offset + furniture.length) % furniture.length);
  }
  return (
    <>
      <section className="home-lead">
        <h1>
          Përditë, <em>për vite.</em>
        </h1>
        <Stack className="home-intro-copy">
          <p>Mobilje me porosi, të punuara në Ferizaj sipas përmasave të shtëpisë suaj.</p>
          <Action to="/#mobiljet" icon="down">
            Shfleto mobiljet
          </Action>
        </Stack>
      </section>
      <section
        className="showcase"
        aria-label="Mobiljet e përzgjedhura"
        style={{ backgroundImage: 'url(' + item.image + ')' }}
      >
        <Stack className="slide-tools">
          <Stack className="slide-count" aria-live="polite">
            <small>{(slide + 1).toString().padStart(2, '0')}</small>
            <i className="slide-track">
              <i style={{ width: (slide + 1) * 20 + '%' }} />
            </i>
            <small>05</small>
            <b className="slide-name">{item.title.join(' ')}</b>
          </Stack>
          <Stack className="slide-controls">
            <button aria-label="Mobilja e mëparshme" onClick={() => move(-1)}>
              <StudioIcon name="left" size={20} />
            </button>
            <button aria-label="Mobilja tjetër" onClick={() => move(1)}>
              <StudioIcon name="right" size={20} />
            </button>
          </Stack>
        </Stack>
      </section>
      <section className="featured" id="mobiljet">
        <Stack className="section-head">
          <h2>
            Në <em>shtëpi.</em>
          </h2>
          <Action to="/mobiljet">Të gjitha mobiljet</Action>
        </Stack>
        <Stack className="card-row">
          {furniture.slice(1, 3).map((obj) => (
            <Card key={obj.slug} {...obj} to={'/mobiljet/' + obj.slug} />
          ))}
        </Stack>
        <Action to="/mobiljet">Të gjitha mobiljet</Action>
      </section>
      <section className="workshop">
        <img src="/img/concept/workshop.avif" alt="Punishtja e mobiljeve" loading="lazy" />
        <Stack className="workshop-copy">
          <small>PROCESI</small>
          <h2>
            Nga ideja <em>te oferta.</em>
          </h2>
          <p>
            Në punishten tonë në Ferizaj zgjedhim bashkë materialet dhe ngjyrat. Pastaj vijmë te ju
            për matjet dhe përgatisim ofertën.
          </p>
          <Action to="/procesi">Si punojmë</Action>
        </Stack>
      </section>
    </>
  );
}
