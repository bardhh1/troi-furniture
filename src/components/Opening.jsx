import { useEffect, useState } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { Stack } from '@astryxdesign/core/Stack';

const sessionKey = 'troi-opening-v2-seen';
const reducedMotion = '(prefers-reduced-motion: reduce)';

function shouldOpen() {
  if (window.location.pathname !== '/' || window.location.hash || window.matchMedia(reducedMotion).matches) {
    return false;
  }
  try {
    return sessionStorage.getItem(sessionKey) !== '1';
  } catch {
    return true;
  }
}

export default function Opening() {
  const [open, setOpen] = useState(shouldOpen);

  useEffect(() => {
    if (!open) return;

    try {
      sessionStorage.setItem(sessionKey, '1');
    } catch {
      // Storage can be unavailable in private or embedded contexts.
    }

    const dismiss = () => setOpen(false);
    const onKey = (event) => { if (event.key === 'Escape') dismiss(); };
    const onFocus = (event) => { if (!event.target.closest('.site-opening')) dismiss(); };
    const preference = window.matchMedia(reducedMotion);
    window.addEventListener('keydown', onKey);
    window.addEventListener('scroll', dismiss, { passive: true });
    document.addEventListener('focusin', onFocus);
    preference.addEventListener('change', dismiss);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', dismiss);
      document.removeEventListener('focusin', onFocus);
      preference.removeEventListener('change', dismiss);
    };
  }, [open]);

  if (!open) return null;

  return (
    <Stack className="site-opening" onAnimationEnd={(event) => {
      if (event.target === event.currentTarget && event.animationName === 'opening-exit') setOpen(false);
    }}>
      <Stack className="opening-signature" aria-hidden="true" align="center">
        <img className="opening-mark" src="/img/concept/troi-symbol.png" width="332" height="256" alt="" />
        <img className="opening-wordmark" src="/img/concept/troi-wordmark.png" width="628" height="132" alt="" />
      </Stack>
      <Button className="opening-skip" label="Anashkalo hyrjen" variant="ghost" onClick={() => {
        setOpen(false);
        document.getElementById('main')?.focus({ preventScroll: true });
      }} />
    </Stack>
  );
}
