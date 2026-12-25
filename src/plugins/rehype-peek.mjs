import { SKIP, visit } from 'unist-util-visit';

/**
 * Markdown links may not contain spaces, so `[text](map:Café Engel, Helsinki)`
 * would stay as plain text. Place and folder names often do, so accept them.
 */
export function remarkPeekSpaces() {
  const link = /\[([^\]\n]+)\]\(((?:map|gallery):(?:[^()\n]|\([^()\n]*\))*)\)/gi;
  return (tree) => {
    visit(tree, 'text', (node, index, parent) => {
      const parts = [];
      let end = 0;
      for (const match of node.value.matchAll(link)) {
        parts.push({ type: 'text', value: node.value.slice(end, match.index) });
        parts.push({
          type: 'link',
          url: encodeURI(match[2]),
          children: [{ type: 'text', value: match[1] }],
        });
        end = match.index + match[0].length;
      }
      if (parts.length === 0) return;
      parts.push({ type: 'text', value: node.value.slice(end) });
      parent.children.splice(index, 1, ...parts);
      return [SKIP, index + parts.length];
    });
  };
}

/**
 * Turns three kinds of plain Markdown link into words that open a small card:
 *
 *   [text](gallery:folder)      photos in a folder next to the post
 *   [text](map:place name)      a Google Maps card; `map:` alone uses the text
 *   [text](video:https://...)   a YouTube or Bilibili player
 *
 * Google Maps "place" URLs copied from the address bar become map cards too.
 * The card itself is built in src/scripts/peek.ts.
 */
export default function rehypePeek() {
  return (tree, file) => {
    const galleries = new Set();

    visit(tree, 'element', (node) => {
      if (node.tagName !== 'a') return;
      const href = String(node.properties.href ?? '');

      const gallery = /^gallery:(.+)$/i.exec(href);
      if (gallery) {
        const folder = decode(gallery[1]).replace(/^\.?\/+|\/+$/g, '');
        galleries.add(folder);
        node.tagName = 'span';
        node.properties = {
          className: ['peek'],
          role: 'button',
          tabIndex: 0,
          ariaHasPopup: 'dialog',
          dataPeek: 'gallery',
          dataSrc: folder,
        };
        return;
      }

      const place = parsePlace(href, textOf(node));
      if (place) {
        node.properties = {
          className: ['peek'],
          href: place.href,
          target: '_blank',
          rel: ['noopener'],
          dataPeek: 'map',
          dataSrc: place.query,
        };
        return;
      }

      const video = /^video:(.+)$/i.exec(href);
      if (video) {
        const url = decode(video[1]);
        const embed = parseVideo(url);
        if (!embed) {
          file.fail(`video: only YouTube and Bilibili links are supported, got "${url}"`, node);
        }
        node.properties = {
          className: ['peek'],
          href: url,
          target: '_blank',
          rel: ['noopener'],
          dataPeek: 'video',
          dataSrc: embed,
        };
      }
    });

    // Read back by the post page, which optimises just these photos.
    if (file.data.astro?.frontmatter) {
      file.data.astro.frontmatter.galleries = [...galleries];
    }
  };
}

function parsePlace(href, text) {
  const short = /^map:(.*)$/i.exec(href);
  if (short) {
    const query = decode(short[1]).replace(/\+/g, ' ').trim() || text;
    return {
      query,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`,
    };
  }
  const full = /^https:\/\/(?:www|maps)\.google\.[a-z.]+\/maps\/place\/([^/@?]+)/i.exec(href);
  if (full) {
    const pin = /!3d(-?[\d.]+)!4d(-?[\d.]+)/.exec(href) ?? /@(-?[\d.]+),(-?[\d.]+)/.exec(href);
    const name = decode(full[1]).replace(/\+/g, ' ');
    return { query: pin ? `${name} @${pin[1]},${pin[2]}` : name, href };
  }
  return null;
}

function parseVideo(url) {
  const youtube = /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/.exec(url);
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube[1]}`;
  const bilibili = /bilibili\.com\/video\/(BV\w+)/.exec(url);
  if (bilibili) {
    return `https://player.bilibili.com/player.html?bvid=${bilibili[1]}&autoplay=0&danmaku=0`;
  }
  return null;
}

function textOf(node) {
  if (node.type === 'text') return node.value;
  return (node.children ?? []).map(textOf).join('');
}

function decode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}
