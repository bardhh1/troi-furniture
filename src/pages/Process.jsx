import { useState } from 'react';
import { Stack } from '@astryxdesign/core/Stack';
import StudioIcon from '../components/StudioIcon';
import { processSteps } from '../catalog';
const questions = [
  [
    'A duhet t’i kem matjet gati?',
    'Jo. Nëse keni një skicë ose përmasa të përafërta, sillini në takim. Matjet e sakta i bëjmë ne në shtëpinë tuaj.',
  ],
  [
    'A mund të sjell një fotografi si shembull?',
    'Po. Sillni fotografitë në takim që të diskutojmë pamjen, materialet dhe detajet që ju pëlqejnë.',
  ],
  [
    'Si caktohet çmimi i mobiljeve?',
    'Pas matjeve dhe zgjedhjes së materialeve, përgatisim ofertën për projektin tuaj.',
  ],
];
export default function Process() {
  const [active, setActive] = useState(0);
  return (
    <>
      <section className="page-lead">
        <h1>
          Si <em>punojmë.</em>
        </h1>
        <p>
          Fillojmë me një telefonatë. Para se të japim çmimin, i zgjedhim materialet bashkë dhe e
          masim hapësirën në vend.
        </p>
      </section>
      <section className="steps">
        <img src="/img/concept/workshop.avif" alt="Punishtja në Ferizaj" />
        <ol className="step-list">
          {processSteps.map(([title, body], i) => (
            <li key={title} className="step">
              <small>{(i + 1).toString().padStart(2, '0')}</small>
              <Stack className="step-copy">
                <h2>{title}</h2>
                <p>{body}</p>
              </Stack>
            </li>
          ))}
        </ol>
      </section>
      <section className="faq">
        <h2>
          Pyetje të <em>shpeshta</em>
        </h2>
        <Stack className="questions">
          {questions.map(([question, answer], i) => (
            <section className="question" key={question}>
              <button aria-expanded={active === i} onClick={() => setActive(active === i ? -1 : i)}>
                <b>{question}</b>
                {active !== i && <StudioIcon name="plus" size={20} />}
              </button>
              {active === i && <p>{answer}</p>}
            </section>
          ))}
        </Stack>
      </section>
    </>
  );
}
