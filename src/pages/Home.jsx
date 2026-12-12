import { Stack } from '@astryxdesign/core/Stack';
import { Link } from 'react-router-dom';
import { Cta, StartProject } from '../components/SiteSections';
import { furniture, processSteps } from '../catalog';

export default function Home() {
  return (
    <>
      <section className="home-hero dark-surface" aria-labelledby="home-title">
        <img className="hero-image" src="/img/concept/hero.jpg" width="1920" height="1282"
          alt="" fetchPriority="high" />
        <Stack className="shell hero-content" align="start" justify="end">
          <Stack className="hero-copy" align="start">
            <p className="overline">Mobilje me porosi në Ferizaj</p>
            <h1 id="home-title">E jotja në<br />çdo detaj.</h1>
            <p className="hero-description">Dizajnojmë dhe punojmë mobilje sipas hapësirës, stilit dhe mënyrës si jeton.</p>
          </Stack>
          <Cta className="hero-cta" to="/contact" label="Bisedo për projektin" />
        </Stack>
      </section>
      <section className="home-furniture" aria-labelledby="home-furniture-title">
        <Stack className="shell home-section">
          <Stack className="section-title" data-scroll-reveal="">
            <p className="overline">Mobiljet</p>
            <h2 id="home-furniture-title">Mobilje sipas masës.</h2>
          </Stack>
          <ul className="home-categories">
            {furniture.map(({ id, name, image, alt, summary }) => (
              <li key={id} data-scroll-reveal="">
                <Link className="home-category" to={`/mobiljet#${id}`}>
                  <img src={image} alt={alt} loading="lazy" decoding="async" />
                  <Stack className="home-category-copy">
                    <h3>{name}</h3>
                    <p>{summary}</p>
                  </Stack>
                </Link>
              </li>
            ))}
          </ul>
        </Stack>
      </section>
      <section className="home-process surface-muted" aria-labelledby="home-process-title">
        <Stack className="shell home-section">
          <Stack className="section-title" data-scroll-reveal="">
            <p className="overline"><Link to="/procesi">Procesi</Link></p>
            <h2 id="home-process-title">Nga telefonata te oferta.</h2>
          </Stack>
          <ol className="home-steps">
            {processSteps.map(([title, description], index) => (
              <li key={title} data-scroll-reveal="">
                <p className="overline" aria-hidden="true">0{index + 1}</p>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </Stack>
      </section>
      <StartProject />
    </>
  );
}
