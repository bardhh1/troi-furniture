import { Stack } from '@astryxdesign/core/Stack';
import { processSteps } from '../catalog';
import { PageIntro, StartProject } from '../components/SiteSections';

const questions = [
  ['Çfarë duhet të përgatis për takimin?', 'Nëse ke foto, një skicë ose përmasa orientuese, na i trego gjatë takimit. Flasim edhe për materialet dhe organizimin që preferon.'],
  ['Kur e marr ofertën?', 'Ofertën e përgatisim pasi të marrim përmasat dhe të sqarojmë detajet e projektit.'],
  ['Ku bëhen matjet?', 'Matjet i bëjmë në hapësirën ku do të vendosen mobiljet. Lokacionin dhe orarin i caktojmë bashkë.'],
];

export default function Process() {
  return (
    <>
      <PageIntro label="Si punojmë" title="Nga ideja te oferta.">
        Çdo porosi fillon me një bisedë. Pastaj takohemi, i marrim matjet dhe e përgatisim ofertën për projektin tënd.
      </PageIntro>
      <section className="shell process-detail" aria-label="Hapat e procesit">
        <ol className="process-steps">
          {processSteps.map(([title, description], index) => (
            <li key={title} data-scroll-reveal="">
              <b className="step-number" aria-hidden="true">0{index + 1}</b>
              <Stack className="step-copy">
                <h2>{title}</h2>
                <p>{description}</p>
              </Stack>
            </li>
          ))}
        </ol>
      </section>
      <section className="surface-muted" aria-labelledby="faq-title">
        <Stack className="shell faq-layout">
          <h2 id="faq-title">Pyetje të shpeshta</h2>
          <dl className="faq-list">
            {questions.map(([question, answer]) => (
              <Stack className="faq-item" key={question} data-scroll-reveal="">
                <dt>{question}</dt>
                <dd>{answer}</dd>
              </Stack>
            ))}
          </dl>
        </Stack>
      </section>
      <StartProject />
    </>
  );
}
