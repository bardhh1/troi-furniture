import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button } from '@astryxdesign/core/Button';
import { Stack } from '@astryxdesign/core/Stack';
import { ToggleButton } from '@astryxdesign/core/ToggleButton';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { categories, quoteLink } from '../business';
import { projects } from '../projects';

const filters = [{ id: 'all', label: 'Të gjitha' }, ...categories];


function ProjectDialog({ project, onClose }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const count = project.photos.length;

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  function move(offset) {
    setIndex((current) => (current + offset + count) % count);
  }

  function close() {
    dialog.current.close();
    onClose();
  }

  function handleKey(event) {
    if (count < 2) return;
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
  }

  return (
    <dialog
      ref={dialog}
      className="project-dialog"
      aria-labelledby="project-title"
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClick={(event) => { if (event.target === event.currentTarget) close(); }}
      onKeyDown={handleKey}
    >
      <Stack className="dialog-content" gap={2}>
        <Stack className="dialog-header" direction="horizontal" align="center" justify="between" gap={2}>
          <h2 id="project-title">{project.title}</h2>
          <Button label="Mbyll projektin" icon={<X size={20} />} isIconOnly onClick={close} />
        </Stack>
        <img className="dialog-photo" src={project.photos[index]} alt={`${project.title}, pamja ${index + 1}`} />
        <Stack className="dialog-actions" direction="horizontal" align="center" justify="end" wrap="wrap" gap={2}>
          {count > 1 && (
            <Stack className="photo-controls" direction="horizontal" align="center" gap={1}>
              <Button label="Fotoja e mëparshme" icon={<ArrowLeft size={18} />} isIconOnly onClick={() => move(-1)} />
              <output aria-live="polite">{index + 1} / {count}</output>
              <Button label="Fotoja tjetër" icon={<ArrowRight size={18} />} isIconOnly onClick={() => move(1)} />
            </Stack>
          )}
          <Button href={quoteLink(project.title)} target="_blank" rel="noreferrer"
            label="Kërko ofertë në WhatsApp" variant="primary" size="lg" />
        </Stack>
      </Stack>
    </dialog>
  );
}

export default function Gallery() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedCategory = searchParams.get('cat');
  const active = filters.find(({ id }) => id === requestedCategory)?.id ?? 'all';
  const results = active === 'all' ? projects : projects.filter(({ category }) => category === active);
  const project = results.find(({ id }) => id === searchParams.get('project'));

  function setProject(item) {
    const next = new URLSearchParams(searchParams);
    if (item) next.set('project', item.id);
    else next.delete('project');
    setSearchParams(next, { replace: true });
  }

  return (
    <>
      <section className="gallery-hero" aria-labelledby="gallery-title">
        <Stack className="shell page-heading" gap={2}>
          <h1 id="gallery-title">Projektet tona</h1>
          <p className="page-description">Kuzhina, garderoba, dhoma gjumi dhe mobilje për TV, të punuara me porosi.</p>
        </Stack>
      </section>
      <section className="shell gallery" aria-label="Rezultatet e projekteve">
        <Stack className="gallery-toolbar" direction="horizontal" align="center" justify="between" wrap="wrap" gap={2}>
          <Stack className="filters" role="group" aria-label="Filtro projektet sipas kategorisë"
            direction="horizontal" gap={1} wrap="wrap">
            {filters.map(({ id, label }) => (
              <ToggleButton key={id} label={label} isPressed={id === active}
                onClick={() => setSearchParams(id === 'all' ? {} : { cat: id })} />
            ))}
          </Stack>
          <output className="result-count" aria-live="polite">{results.length} {results.length === 1 ? 'projekt' : 'projekte'}</output>
        </Stack>
        <ul className="project-grid" data-category={active}>
          {results.map((item, index) => (
            <li key={item.id} data-scroll-reveal="">
              <button className="project-card" type="button"
                aria-haspopup="dialog" onClick={() => setProject(item)}>
                <img src={item.cover ?? item.photos[0]}
                  srcSet={item.cover ? `${item.cover} 533w, ${item.photos[0]} ${item.width ?? 1680}w` : undefined}
                  sizes={item.cover ? '(max-width: 35rem) 90vw, (max-width: 90rem) 44vw, 642px' : undefined}
                  alt="" loading={index < 2 ? 'eager' : 'lazy'} decoding={index < 2 ? 'auto' : 'async'} />
                <Stack as="span" className="card-caption" direction="horizontal" align="center" justify="between" gap={1}>
                  <strong>{item.title}</strong>
                  {item.photos.length > 1 && <small>{item.photos.length} foto</small>}
                </Stack>
              </button>
            </li>
          ))}
        </ul>
        {project && <ProjectDialog key={project.id} project={project} onClose={() => setProject(null)} />}
      </section>
    </>
  );
}
