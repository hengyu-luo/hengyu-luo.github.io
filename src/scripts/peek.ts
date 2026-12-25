// Cards that open over a word: photo strips, maps and videos.
// Hovering previews a card; clicking or tapping keeps it open.
import type { Photo } from '../lib/galleries';
import { openLightbox } from './lightbox';
import { icon, el } from './dom';

export type Labels = Record<'photo' | 'openMap' | 'prev' | 'next' | 'close', string>;

const { galleries, labels, lang } = JSON.parse(
  document.getElementById('peek-data')!.textContent!,
) as { galleries: Record<string, Photo[]>; labels: Labels; lang: string };

const EDGE = 12;
const GAP = 8;

let card: HTMLElement | null = null;
let trigger: HTMLElement | null = null;
let pinned = false;
let timer = 0;

for (const word of document.querySelectorAll<HTMLElement>('.peek')) {
  word.setAttribute('aria-expanded', 'false');

  word.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    clearTimeout(timer);
    if (trigger === word || pinned) return;
    timer = window.setTimeout(() => open(word, event), 120);
  });
  word.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse') closeSoon();
  });
  word.addEventListener('click', (event) => {
    // Cmd/Ctrl-click still opens a map or video link in a new tab.
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    clearTimeout(timer);
    if (trigger === word && pinned) return close();
    if (trigger !== word) open(word, event);
    pinned = true;
    // Keyboard "clicks" have no pointer: move focus into the card.
    if (event.detail === 0) card?.querySelector<HTMLElement>('button, a')?.focus();
  });
  if (word.getAttribute('role') === 'button') {
    word.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      word.click();
    });
  }
}

document.addEventListener('pointerdown', (event) => {
  const target = event.target as Element;
  if (!card || card.contains(target) || target.closest('.peek, .lightbox')) return;
  close();
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !card || document.querySelector('.lightbox[open]')) return;
  const word = trigger;
  close();
  word?.focus({ preventScroll: true });
});
window.addEventListener('resize', () => {
  if (card && trigger) place(card, trigger);
});
// Clicking into a video moves focus to its iframe: keep the card while it plays.
window.addEventListener('blur', () => {
  if (card?.contains(document.activeElement)) pinned = true;
});

function open(word: HTMLElement, pointer?: MouseEvent) {
  close();
  trigger = word;
  card = build(word);
  card.addEventListener('pointerenter', () => clearTimeout(timer));
  card.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse') closeSoon();
  });
  document.body.append(card);
  place(card, word, pointer);
  word.setAttribute('aria-expanded', 'true');
}

function close() {
  clearTimeout(timer);
  card?.remove();
  trigger?.setAttribute('aria-expanded', 'false');
  card = trigger = null;
  pinned = false;
}

function closeSoon() {
  clearTimeout(timer);
  if (!pinned) timer = window.setTimeout(close, 220);
}

/** Above the line the pointer is on, or below it when there is no room above. */
function place(card: HTMLElement, word: HTMLElement, pointer?: MouseEvent) {
  const lines = [...word.getClientRects()];
  const line =
    lines.find((r) => pointer && pointer.clientY >= r.top && pointer.clientY <= r.bottom) ?? lines[0];
  const { offsetWidth: width, offsetHeight: height } = card;
  // On a long phrase stay near the pointer instead of the middle of the line.
  const middle =
    pointer && pointer.detail !== 0 && line.width > 240 ? pointer.clientX : line.left + line.width / 2;
  const viewport = document.documentElement.clientWidth;
  const left = Math.max(EDGE, Math.min(middle - width / 2, viewport - width - EDGE));
  const above = line.top - height - GAP;
  const top = above >= GAP ? above : line.bottom + GAP;
  card.style.left = `${left + scrollX}px`;
  card.style.top = `${top + scrollY}px`;
}

function build(word: HTMLElement): HTMLElement {
  const source = word.dataset.src!;
  const kind = word.dataset.peek!;
  const box = el('div', { className: `peek-card ${kind}` });
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', word.textContent!);

  if (kind === 'gallery') {
    box.append(...strip(galleries[source], word.textContent!));
  } else if (kind === 'map') {
    const { name, pin } = parsePlace(source);
    const link = el('a', {
      className: 'open',
      href: (word as HTMLAnchorElement).href,
      target: '_blank',
      rel: 'noopener',
      textContent: `${name} ↗`,
    });
    link.setAttribute('aria-label', `${name}, ${labels.openMap}`);
    box.append(frame(mapUrl(name, pin), name, true), link);
  } else {
    box.append(frame(source, word.textContent!, false));
  }
  return box;
}

function strip(photos: Photo[], name: string): HTMLElement[] {
  const row = el('div', { className: 'peek-strip' });
  row.classList.toggle('single', photos.length === 1);

  photos.forEach((photo, i) => {
    const image = el('img', { width: photo.w, height: photo.h, alt: '', src: photo.thumb });
    image.style.aspectRatio = `${photo.w} / ${photo.h}`;
    const button = el('button', { type: 'button' }, image);
    button.setAttribute('aria-label', `${name}, ${labels.photo} ${i + 1} / ${photos.length}`);
    button.addEventListener('click', () => {
      pinned = true;
      openLightbox(photos, i, name, labels, (last) => {
        const thumb = row.children[last] as HTMLElement;
        row.scrollLeft = thumb.offsetLeft - (row.clientWidth - thumb.clientWidth) / 2;
        thumb.focus({ preventScroll: true });
      });
    });
    row.append(button);
  });

  const prev = nudge('prev', -1);
  const next = nudge('next', 1);
  const update = () => {
    prev.hidden = row.scrollLeft < 4;
    next.hidden = row.scrollLeft + row.clientWidth > row.scrollWidth - 4;
  };
  row.addEventListener('scroll', update, { passive: true });
  // A mouse wheel only scrolls vertically: turn that into sideways movement.
  row.addEventListener(
    'wheel',
    (event) => {
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY) || row.scrollWidth <= row.clientWidth) return;
      event.preventDefault();
      row.scrollLeft += event.deltaY;
    },
    { passive: false },
  );
  // The arrows depend on the width, which is known once the card is on the page.
  queueMicrotask(update);
  return [row, prev, next];

  function nudge(side: 'prev' | 'next', direction: number) {
    const button = el('button', { type: 'button', className: `peek-nudge ${side}`, tabIndex: -1 });
    button.setAttribute('aria-hidden', 'true');
    button.append(icon(side));
    button.addEventListener('click', () => {
      row.scrollBy({ left: direction * row.clientWidth * 0.8, behavior: 'smooth' });
    });
    return button;
  }
}

function frame(src: string, title: string, decorative: boolean) {
  const iframe = el('iframe', { className: 'peek-frame', src, title });
  iframe.allow = 'fullscreen; picture-in-picture; encrypted-media';
  if (decorative) iframe.tabIndex = -1;
  return iframe;
}

/** "Café Engel @60.17,24.95" is a name with an exact position; the position is optional. */
function parsePlace(source: string) {
  const [, name, pin] = /^(.*?)(?: @(-?[\d.]+,-?[\d.]+))?$/.exec(source)!;
  return { name, pin };
}

function mapUrl(name: string, pin?: string) {
  const url = new URL('https://www.google.com/maps');
  url.searchParams.set('q', name);
  if (pin) url.searchParams.set('ll', pin);
  url.searchParams.set('z', '15');
  url.searchParams.set('hl', lang === 'zh' ? 'zh-CN' : 'en');
  url.searchParams.set('output', 'embed');
  return url.href;
}
