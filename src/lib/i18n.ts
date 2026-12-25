export type Lang = 'en' | 'zh';

/** English lives at the root, Chinese under /zh/. */
export const langPaths = () => [
  { params: { lang: undefined }, props: { lang: 'en' as Lang } },
  { params: { lang: 'zh' }, props: { lang: 'zh' as Lang } },
];

export const href = (lang: Lang, path = '') => (lang === 'zh' ? '/zh/' : '/') + path;

export const t = {
  en: {
    name: 'Hengyu Luo',
    otherName: '罗珩瑜',
    description: 'Hengyu Luo works on multilingual language models at the University of Helsinki.',
    publications: 'Publications',
    blog: 'Blog',
    cv: 'CV',
    otherLang: '中文',
    theme: 'Switch between light and dark',
    selected: 'Selected papers',
    allPublications: 'All publications',
    education: 'Education',
    experience: 'Experience',
    recent: 'Recent posts',
    allPosts: 'All posts',
    noPosts: 'No posts yet.',
    cvSoon: 'My CV is on its way. Until then, you can find my background on',
    draft: 'Draft',
    inLang: { en: 'English', zh: '中文' },
    notFound: 'This page does not exist.',
    goHome: 'Go to the home page',
    peek: {
      photo: 'Photo',
      openMap: 'Open in Google Maps',
      prev: 'Previous',
      next: 'Next',
      close: 'Close',
    },
  },
  zh: {
    name: '罗珩瑜',
    otherName: 'Hengyu Luo',
    description: '罗珩瑜（Hengyu Luo），在赫尔辛基大学研究多语言大模型。',
    publications: '论文',
    blog: '博客',
    cv: '简历',
    otherLang: 'English',
    theme: '切换日间或夜间',
    selected: '代表论文',
    allPublications: '全部论文',
    education: '教育',
    experience: '经历',
    recent: '最近的文章',
    allPosts: '全部文章',
    noPosts: '还没有文章。',
    cvSoon: '简历还在准备中，可以先看我的',
    draft: '草稿',
    inLang: { en: 'English', zh: '中文' },
    notFound: '这个页面不存在。',
    goHome: '回到首页',
    peek: {
      photo: '照片',
      openMap: '在 Google 地图中打开',
      prev: '上一张',
      next: '下一张',
      close: '关闭',
    },
  },
} as const;

export const formatDate = (date: Date, lang: Lang) =>
  new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : 'en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);

/** '2024-02' and '2024-05' become "Feb – May 2024" or "2024年2月至5月". Without an end, it is still going on. */
export const formatMonths = (start: string, end: string | undefined, lang: Lang) => {
  if (lang === 'zh') {
    const [year, month] = start.split('-').map(Number);
    const from = `${year}年${month}月`;
    if (!end) return `${from}至今`;
    const [endYear, endMonth] = end.split('-').map(Number);
    return `${from}至${endYear === year ? '' : `${endYear}年`}${endMonth}月`;
  }
  const months = new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'short', timeZone: 'UTC' });
  if (!end) return `${months.format(new Date(start))} – present`;
  // formatRange puts thin spaces around the dash.
  return months.formatRange(new Date(start), new Date(end)).replaceAll('\u2009', ' ');
};
