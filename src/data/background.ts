import type { ImageMetadata } from 'astro';
import helsinkiLogo from '../assets/logos/helsinki.svg';
import ikeaLogo from '../assets/logos/ikea.svg';
import riseLogo from '../assets/logos/rise.svg';
import uppsalaLogo from '../assets/logos/uppsala.svg';
import type { Lang } from '../lib/i18n';

type Text = Record<Lang, string>;

export type Logo = {
  /** An SVG or PNG with a transparent background. */
  image: ImageMetadata;
  /** Paints the whole shape in one colour. Leave it out to show the picture in its own colours. */
  color?: string;
};

export type Entry = {
  logo: Logo;
  role: Text;
  /** Institution, city, country. */
  place: Text;
  /** Year and month, such as '2024-09'. Leave out `end` while it is still going on. */
  start: string;
  end?: string;
  note?: Text;
};

// Helsinki and RISE have black and white logos, so these follow the text colour day and night.
const helsinki: Logo = { image: helsinkiLogo, color: 'var(--ink)' };
const rise: Logo = { image: riseLogo, color: 'var(--ink)' };
// Uppsala's own red, a little lighter at night.
const uppsala: Logo = { image: uppsalaLogo, color: 'light-dark(#bd2b30, #e2666a)' };
const ikea: Logo = { image: ikeaLogo };

// Shown on the home page, newest first. The CV has its own, longer version in cv/resume.yml.
export const education: Entry[] = [
  {
    logo: helsinki,
    role: { en: 'PhD in Computational Linguistics', zh: '计算语言学博士（在读）' },
    place: { en: 'University of Helsinki, Helsinki, Finland', zh: '赫尔辛基大学，赫尔辛基，芬兰' },
    start: '2024-09',
    note: {
      en: 'Supervised by Prof. Jörg Tiedemann, co-advised by Dr. Raúl Vázquez and Prof. Filip Ginter.',
      zh: '导师是 Jörg Tiedemann 教授，共同指导是 Raúl Vázquez 博士和 Filip Ginter 教授。',
    },
  },
  {
    logo: uppsala,
    role: { en: 'MA in Language Technology', zh: '语言技术硕士' },
    place: { en: 'Uppsala University, Uppsala, Sweden', zh: '乌普萨拉大学，乌普萨拉，瑞典' },
    start: '2021-09',
    end: '2023-06',
    note: {
      en: 'Uppsala University Global Scholarship, a full tuition waiver.',
      zh: '获乌普萨拉大学全球奖学金，学费全免。',
    },
  },
];

export const experience: Entry[] = [
  {
    logo: helsinki,
    role: { en: 'Doctoral Researcher', zh: '博士研究员' },
    place: { en: 'University of Helsinki, Helsinki, Finland', zh: '赫尔辛基大学，赫尔辛基，芬兰' },
    start: '2024-09',
  },
  {
    logo: rise,
    role: { en: 'AI Software Engineer Intern', zh: 'AI 软件工程师（实习）' },
    place: { en: 'RISE Research Institutes of Sweden, Västerås, Sweden', zh: '瑞典国家研究院（RISE），韦斯特罗斯，瑞典' },
    start: '2024-02',
    end: '2024-05',
    note: {
      en: 'Built a course recommender chatbot in Swedish, with retrieval from a Neo4j knowledge graph.',
      zh: '做了一个瑞典语的课程推荐聊天机器人，从 Neo4j 知识图谱里检索信息。',
    },
  },
  {
    logo: ikea,
    role: { en: 'Thesis Worker, then Data Scientist Intern', zh: '硕士论文实习，后为数据科学实习生' },
    place: { en: 'Ingka Group (IKEA), Malmö, Sweden', zh: '英格卡集团（宜家），马尔默，瑞典' },
    start: '2023-01',
    end: '2023-08',
    note: {
      en: 'Wrote my master’s thesis on classifying customer conversations with small language models, supervised by Dr. Peng Liu (then Senior Data Scientist at Ingka Group) and Prof. Joakim Nivre (Uppsala University). Later built a customer support chatbot.',
      zh: '硕士论文研究怎样用小语言模型给客服对话分类，由 Peng Liu 博士（时任英格卡集团高级数据科学家）和 Joakim Nivre 教授（乌普萨拉大学）指导。之后做了一个客服聊天机器人。',
    },
  },
];
