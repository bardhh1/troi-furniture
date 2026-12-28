import { Link, useParams } from 'react-router-dom';
import { Stack } from '@astryxdesign/core/Stack';
import StudioIcon from '../components/StudioIcon';
import { Photo, Action, Card } from '../components/SiteSections';
import { furniture } from '../catalog';

export default function Furniture() {
  const { slug } = useParams();
  const item = furniture.find((row) => row.slug === slug);
  if (item) return <Detail item={item} />;
  return (
    <>
      <section className="page-lead">
        <h1>
          Mobiljet<em>.</em>
        </h1>
        <p>
          Zgjidhni hapësirën që po arredoni. Çdo mobilje e përshtatim me përmasat, materialet dhe
          mënyrën si e përdorni.
        </p>
      </section>
      <section className="collection" aria-label="Kategoritë">
        <Link id="kuzhina" to="/mobiljet/kuzhina" className="collection-hero">
          <Stack className="collection-caption">
            <strong>Kuzhina</strong>
            <i>
              <StudioIcon size={22} />
            </i>
          </Stack>
        </Link>
        {[furniture.slice(1, 3), furniture.slice(3)].map((row) => (
          <Stack className="card-row" key={row[0].slug}>
            {row.map((obj) => (
              <Card key={obj.slug} {...obj} id={obj.slug} to={'/mobiljet/' + obj.slug} />
            ))}
          </Stack>
        ))}
      </section>
    </>
  );
}
function Detail({ item }) {
  const kitchen = item.slug === 'kuzhina';
  return (
    <>
      <section data-category={item.slug} className={'detail' + (kitchen ? '' : ' standard-detail')}>
        <Link to="/mobiljet" className="back-link">
          <StudioIcon name="left" size={18} />
          <b>Të gjitha mobiljet</b>
        </Link>
        <Stack className="detail-layout">
          <Photo className="detail-photo" src={item.image} alt={item.title.join(' ')} />
          <Stack className="detail-copy">
            <h1>
              {item.title[0]} <em>{item.title[1]}</em>
            </h1>
            <p>{item.description}</p>
            <Stack className="tones">
              <small>TONET</small>
              <Stack className="tone-list">
                {item.tones.map(([name, color]) => (
                  <Stack className="tone" key={name}>
                    <i style={{ backgroundColor: color }} />
                    <b>{name}</b>
                  </Stack>
                ))}
              </Stack>
            </Stack>
            <Action to={'/contact?lloji=' + encodeURIComponent(item.label) + '#oferta'} pill>
              Kërko ofertë
            </Action>
          </Stack>
        </Stack>
      </section>
      {kitchen && (
        <section className="related">
          <h2>
            Kuzhina <em>të tjera</em>
          </h2>
          <Stack className="card-row">
            <Card
              image="/img/concept/kitchen.jpg"
              label="Në tone të çelëta"
              to="/gallery?cat=kitchens&project=kuzhine-tone-te-celeta"
            />
            <Card
              image="/img/concept/hero.jpg"
              label="Në dru të errët"
              to="/gallery?cat=kitchens&project=kuzhine-dru-i-erret"
            />
          </Stack>
        </section>
      )}
    </>
  );
}
