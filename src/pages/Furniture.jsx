import { Stack } from '@astryxdesign/core/Stack';
import { Link } from 'react-router-dom';
import { furniture } from '../catalog';
import { PageIntro, StartProject } from '../components/SiteSections';

const palettes = [
  ['light', 'E çelët dhe natyrale', 'Lis i çelët · Rërë · Ar i krehur'],
  ['warm', 'E ngrohtë dhe e thellë', 'Arrë · Gur krem · Bronz'],
  ['modern', 'E pastër dhe moderne', 'Gri guri · E bardhë e ngrohtë · Grafit'],
];

export default function Furniture() {
  return (
    <>
      <PageIntro label="Mobiljet" title="Sipas hapësirës sate.">
        Zgjidh çfarë të duhet për shtëpinë. Përmasat, materialet dhe organizimin i vendosim bashkë.
      </PageIntro>
      <section className="shell furniture-rows" aria-label="Llojet e mobiljeve">
        {furniture.map(({ id, category, name, image, alt, description }) => (
          <Stack as="article" className="furniture-row" id={id} key={id}>
            <Link to={`/gallery?cat=${category}`} aria-label={`Shiko projektet për ${name.toLowerCase()}`} data-scroll-reveal="">
              <img src={image} alt={alt} loading="lazy" decoding="async" />
            </Link>
            <Stack className="furniture-copy" data-scroll-reveal="">
              <h2>{name}</h2>
              <p>{description}</p>
            </Stack>
          </Stack>
        ))}
      </section>
      <section className="surface-muted" aria-label="Mobilje të tjera me porosi">
        <Stack className="shell other-furniture" direction="horizontal" justify="between">
          <Stack>
            <h2><Link to="/gallery?cat=tvstands">Komoda TV</Link></h2>
            <p>Ruajtje për pajisjet dhe kabllot.</p>
          </Stack>
          <Stack>
            <h2>Paradhoma</h2>
            <p>Hapësirë për këpucë, pallto dhe gjëra të përditshme.</p>
          </Stack>
        </Stack>
      </section>
      <section className="materials-section" aria-labelledby="materials-title">
        <Stack className="shell materials-inner">
          <Stack className="section-title" data-scroll-reveal="">
            <p className="overline">Ide për kombinime</p>
            <h2 id="materials-title">Materiale që shkojnë bashkë.</h2>
            <p>Tri paleta orientuese për të nisur bisedën rreth projektit tënd.</p>
          </Stack>
          <ul className="materials-grid">
            {palettes.map(([key, title, description]) => (
              <li key={key} data-scroll-reveal="">
                <Stack className={`material-swatch swatch-${key}`} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </Stack>
      </section>
      <StartProject />
    </>
  );
}
