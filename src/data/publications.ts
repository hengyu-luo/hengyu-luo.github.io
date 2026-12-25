export type Publication = {
  title: string;
  authors: string[];
  venue: string;
  year: number;
  /** The paper's page in the conference proceedings. The title and the venue both link here. */
  url: string;
  links?: { label: string; url: string }[];
  /** Shown on the home page. */
  selected?: boolean;
};

/** Your name as it appears in author lists; it is set in bold. */
export const me = 'Hengyu Luo';

// Newest first. Within a year the order here is the order on the page.
export const publications: Publication[] = [
  {
    title:
      'Overview of SHROOM-Visions 2026: A Shared Task on Hallucination Detection in Large Vision-Language Models',
    authors: ['Raúl Vázquez', 'Aman Sinha', 'Chuyuan Li', 'Artem Shelmanov', 'Artem Vazhentsev', 'Claudio Savelli', 'Eduardo Calò', 'Emilio Raimond', 'Stella Frank', 'Hengyu Luo', 'Flavio Giobergia', 'Vincent Segonne', 'Lorenzo Vaiani', 'Jörg Tiedemann', 'Timothee Mickus'],
    venue: 'UncertaiNLP Workshop at EMNLP',
    year: 2026,
    url: 'https://aclanthology.org/2026.uncertainlp-main.27/',
    links: [
      { label: 'Shared task', url: 'https://helsinki-nlp.github.io/shroom/2026' },
    ],
  },
  {
    title:
      'Can Humans Dream of Electric Sheep? Human-Written Samples for Fine-Grained Vision-and-Language Hallucination Benchmarking',
    authors: ['Timothee Mickus', 'Claudio Savelli', 'Eduardo Calò', 'Emilio Raimond', 'Stella Frank', 'Hengyu Luo', 'Flavio Giobergia', 'Vincent Segonne', 'Chuyuan Li', 'Aman Sinha', 'Lorenzo Vaiani', 'Jörg Tiedemann', 'Raúl Vázquez'],
    venue: 'EMNLP',
    year: 2026,
    url: 'https://aclanthology.org/2026.emnlp-main.1318/',
  },
  {
    title: 'MaLA: A Corpus and Data Mix for Massive Language Adaptation of Large Language Models',
    authors: ['Shaoxiong Ji', 'Zihao Li', 'Jaakko Paavola', 'Peiqin Lin', 'Pinzhen Chen', 'Dayyán O’Brien', 'Hengyu Luo', 'Hinrich Schütze', 'Jörg Tiedemann', 'Barry Haddow'],
    venue: 'COLM',
    year: 2026,
    // COLM's DOI leads to a paid download; its own site links to OpenReview.
    url: 'https://openreview.net/forum?id=UdXxVM3VnE',
  },
  {
    title:
      'Data-Centric Continual Pre-training for 500+ Languages: A New Bilingual Translation Corpus and Multilingual Models',
    authors: ['Shaoxiong Ji', 'Zihao Li', 'Jaakko Paavola', 'Hengyu Luo', 'Jörg Tiedemann'],
    venue: 'Findings of ACL',
    year: 2026,
    url: 'https://aclanthology.org/2026.findings-acl.937/',
    links: [
      { label: 'Project', url: 'https://www.olaresearch.org/EMMA-500-Gen2/' },
    ],
  },
  {
    title:
      'OpenSubtitles2024: A Massively Parallel Dataset of Movie Subtitles for MT Development and Evaluation',
    authors: ['Jörg Tiedemann', 'Hengyu Luo'],
    venue: 'LREC',
    year: 2026,
    url: 'https://aclanthology.org/2026.lrec-1.700/',
    selected: true,
  },
  {
    title:
      'Knowledge Distillation as Decontamination? Revisiting the “Data Laundering” Concern in Classification Tasks',
    authors: ['Hengyu Luo', 'Raúl Vázquez', 'Timothee Mickus', 'Filip Ginter', 'Jörg Tiedemann'],
    venue: 'ICLR',
    year: 2026,
    url: 'https://proceedings.iclr.cc/paper_files/paper/2026/hash/54ab3dc5105af6b0c013e3f2a42cb162-Abstract-Conference.html',
    links: [
      { label: 'Code', url: 'https://github.com/hengyu-luo/kd-revisiting-data-laundering-concern' },
    ],
    selected: true,
  },
  {
    title: 'GlotEval: A Test Suite for Massively Multilingual Evaluation of Large Language Models',
    authors: ['Hengyu Luo', 'Zihao Li', 'Joseph Attieh', 'Sawal Devkota', 'Ona de Gibert', 'Xu Huang', 'Shaoxiong Ji', 'Peiqin Lin', 'Bhavani Sai Praneeth Varma Mantina', 'Ananda Sreenidhi', 'Raúl Vázquez', 'Mengjie Wang', 'Samea Yusofi', 'Fei Yuan', 'Jörg Tiedemann'],
    venue: 'EMNLP System Demonstrations',
    year: 2025,
    url: 'https://aclanthology.org/2025.emnlp-demos.43/',
    links: [
      { label: 'Code', url: 'https://github.com/MaLA-LM/GlotEval' },
    ],
    selected: true,
  },
  {
    title:
      'Rethinking Multilingual Continual Pretraining: Data Mixing for Adapting LLMs Across Languages and Resources',
    authors: ['Zihao Li', 'Shaoxiong Ji', 'Hengyu Luo', 'Jörg Tiedemann'],
    venue: 'COLM',
    year: 2025,
    url: 'https://openreview.net/forum?id=mpTIzK4Zca',
  },
  {
    title:
      'Towards Data-efficient Customer Intent Recognition with Prompt-based Learning Paradigm',
    authors: ['Hengyu Luo', 'Peng Liu', 'Stefan Esping'],
    venue: 'arXiv preprint',
    year: 2023,
    url: 'https://arxiv.org/abs/2309.14779',
  },
  {
    title: 'Prompt-learning and Zero-shot Text Classification with Domain-specific Textual Data',
    authors: ['Hengyu Luo'],
    venue: 'Master’s thesis, Uppsala University',
    year: 2023,
    url: 'https://www.diva-portal.org/smash/record.jsf?pid=diva2:1767954',
  },
];
