import type { IconName } from '../components/Icon.astro';

/** The icons under your name on the home page. An entry with an empty url is not shown. */
export const links: { icon: IconName; label: string; url: string }[] = [
  { icon: 'scholar', label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=0ruPPBgAAAAJ&hl=en' },
  { icon: 'github', label: 'GitHub', url: 'https://github.com/hengyu-luo' },
  { icon: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/hengyu-l-582434112/' },
  { icon: 'x', label: 'X', url: 'https://x.com/hengyu_luo96' },
  { icon: 'email', label: 'Email', url: 'mailto:hengyu.luo@helsinki.fi' },
];
