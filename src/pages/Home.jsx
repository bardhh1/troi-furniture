import { Link } from 'react-router-dom';
import { Button } from '@astryxdesign/core/Button';
import { Stack } from '@astryxdesign/core/Stack';
import { categories } from '../business';
import { featuredProject, projectHref } from '../projects';

const process = [
  { title: 'Konsultimi', description: 'Na tregoni çfarë ju duhet dhe si e përdorni hapësirën.' },
  { title: 'Dizajni dhe oferta', description: 'Diskutojmë përmasat, materialet dhe dizajnin përpara prodhimit.' },
  { title: 'Prodhimi dhe montimi', description: 'I prodhojmë mobiljet sipas projektit, i dorëzojmë dhe i montojmë.' },
];

export default function Home() {
  return (
    <>
      <section className="hero-section dark-surface" aria-labelledby="home-title">
        <Stack className="hero">
          <figure className="hero-photo">
            <img
              src="/img/web/bg-1040.jpg"
              srcSet="/img/web/bg-640.jpg 640w, /img/web/bg-1040.jpg 1040w, /img/bg.jpg 2048w"
              sizes="(max-width: 90rem) 100vw, 1440px"
              width="2048"
              height="1536"
              alt="Dhomë gjumi me garderobë të integruar dhe ndriçim të ngrohtë"
              fetchPriority="high"
            />
            <figcaption><Link to="/gallery?cat=bedrooms">Dhomë gjumi me porosi</Link></figcaption>
          </figure>
          <Stack className="hero-heading shell">
            <h1 id="home-title">Mobilje me porosi.</h1>
            <Stack className="hero-summary" gap={2}>
              <p>Punuar në Ferizaj, sipas përmasave të hapësirës suaj.</p>
              <Stack className="actions" direction="horizontal" align="center" wrap="wrap" gap={2}>
                <Button as={Link} href="/gallery" label="Shiko projektet" size="lg" variant="primary" />
                <Link to="/contact" className="text-link">Kërko ofertë</Link>
              </Stack>
            </Stack>
          </Stack>
        </Stack>
      </section>

      <section className="section projects-section" aria-labelledby="home-projects">
        <Stack className="shell" gap={4}>
          <Stack className="section-heading" direction="horizontal" align="end" justify="between" wrap="wrap" gap={2}>
            <h2 id="home-projects">Projektet tona</h2>
            <Link className="text-link" to="/gallery">Të gjitha projektet</Link>
          </Stack>
          <ul className="category-grid">
            {categories.map(({ id, label, image }) => (
              <li key={id}>
                <Link className="category-link" to={`/gallery?cat=${id}`}>
                  <figure>
                    <img src={image} alt="" loading="lazy" decoding="async" />
                    <figcaption>{label}</figcaption>
                  </figure>
                </Link>
              </li>
            ))}
          </ul>
        </Stack>
      </section>

      <section className="section feature-section" aria-labelledby="featured-project">
        <Stack className="shell feature-layout">
          <figure className="feature-room">
            <img src={featuredProject.photos[0]} alt="Pamje e plotë e dhomës së gjumit Rajana"
              width="1680" height="1260" loading="lazy" decoding="async" />
          </figure>
          <Stack className="feature-detail" gap={2}>
            <figure>
              <img src={featuredProject.photos[1]} alt="Garderoba e dhomës Rajana me vitrinën e ndriçuar"
                width="1680" height="1260" loading="lazy" decoding="async" />
            </figure>
            <h2 id="featured-project">{featuredProject.title}</h2>
            <p>Fronte të bardha, doreza të zeza dhe vitrinë me ndriçim të ngrohtë.</p>
            <Link className="text-link" to={projectHref(featuredProject)}>Shiko projektin Rajana</Link>
          </Stack>
        </Stack>
      </section>

      <section className="section shell process" aria-labelledby="process-title">
        <h2 id="process-title">Nga ideja te montimi</h2>
        <ol className="process-grid">
          {process.map(({ title, description }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section inquiry dark-surface" aria-labelledby="inquiry-title">
        <Stack className="shell inquiry-inner" direction="horizontal" align="center" justify="between" wrap="wrap" gap={4}>
          <Stack gap={1}>
            <h2 id="inquiry-title">Keni një projekt në mendje?</h2>
            <p>Na dërgoni përmasat e përafërta ose një foto të hapësirës.</p>
          </Stack>
          <Button as={Link} href="/contact" label="Kërko ofertë" size="lg" variant="primary" />
        </Stack>
      </section>
    </>
  );
}
