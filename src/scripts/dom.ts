export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Partial<HTMLElementTagNameMap[K]> = {},
  ...children: Node[]
): HTMLElementTagNameMap[K] {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

const paths = {
  prev: 'M12.5 4 6.5 10l6 6',
  next: 'm7.5 4 6 6-6 6',
  close: 'm5 5 10 10M15 5 5 15',
};

export function icon(shape: keyof typeof paths): SVGElement {
  const template = document.createElement('template');
  template.innerHTML = `<svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[shape]}"/></svg>`;
  return template.content.firstElementChild as SVGElement;
}
