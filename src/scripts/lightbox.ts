// Full-size photos over a dimmed page. Slides sit in a scroll-snap track, so
// swiping is the browser's own; arrows, keys and buttons scroll the same track.
import type { Photo } from '../lib/galleries';
import type { Labels } from './peek';
import { el, icon } from './dom';

export function openLightbox(
  photos: Photo[],
  start: number,
  name: string,
  labels: Labels,
  onClose: (last: number) => void,
) {
  const count = el('p', { className: 'count' });
  const prev = control('prev', () => go(target - 1));
  const next = control('next', () => go(target + 1));
  const close = control('close', () => dialog.close());

  const images = photos.map((photo, i) => {
    const image = el('img', {
      width: photo.w,
      height: photo.h,
      alt: `${name}, ${labels.photo} ${i + 1} / ${photos.length}`,
    });
    image.style.cssText = `--w: ${photo.w}; --ratio: ${photo.w / photo.h}; background-image: url("${photo.thumb}")`;
    return image;
  });
  const track = el(
    'div',
    { className: 'track', tabIndex: -1 },
    ...images.map((image) => el('div', { className: 'slide' }, image)),
  );
  const dialog = el('dialog', { className: 'lightbox', tabIndex: -1 }, track, count, close);
  if (photos.length > 1) dialog.append(prev, next);
  dialog.setAttribute('aria-label', name);

  let current = -1;
  let target = start;

  function show(index: number) {
    if (index === current) return;
    current = index;
    count.textContent = `${index + 1} / ${photos.length}`;
    prev.disabled = index === 0;
    next.disabled = index === photos.length - 1;
    // Load this photo and its neighbours, not the whole gallery.
    for (const i of [index, index + 1, index - 1]) {
      if (!images[i] || images[i].src) continue;
      images[i].sizes = `min(94vw, ${Math.round((86 * photos[i].w) / photos[i].h)}vh)`;
      images[i].srcset = photos[i].srcset;
      images[i].src = photos[i].src;
    }
  }

  function go(index: number, behavior: ScrollBehavior = 'smooth') {
    target = Math.max(0, Math.min(index, photos.length - 1));
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) behavior = 'instant';
    track.scrollTo({ left: target * track.clientWidth, behavior });
    show(target);
  }

  function control(shape: 'prev' | 'next' | 'close', action: () => void) {
    const button = el('button', { type: 'button', className: shape }, icon(shape));
    button.setAttribute('aria-label', labels[shape]);
    button.addEventListener('click', action);
    return button;
  }

  // Catch up after a swipe. (A timer, because older Safari has no `scrollend`.)
  let settle = 0;
  track.addEventListener('scroll', () => {
    clearTimeout(settle);
    settle = window.setTimeout(() => {
      target = Math.round(track.scrollLeft / track.clientWidth);
      show(target);
    }, 90);
  });
  track.addEventListener('click', (event) => {
    if (!(event.target instanceof HTMLImageElement)) dialog.close();
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') go(target - 1);
    else if (event.key === 'ArrowRight') go(target + 1);
    else return;
    event.preventDefault();
  });
  const keepInPlace = () => go(target, 'instant');
  window.addEventListener('resize', keepInPlace);
  dialog.addEventListener('close', () => {
    window.removeEventListener('resize', keepInPlace);
    dialog.remove();
    onClose(target);
  });

  document.body.append(dialog);
  dialog.showModal();
  dialog.focus();
  go(start, 'instant');
}
