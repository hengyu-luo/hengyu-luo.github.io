// Builds cv/cv.pdf from cv/resume.yml and the site's own publication list.
// Uses yamlresume's moderncv-banking template, changed to show places, profile
// names and full author lists. Needs tectonic: brew install tectonic
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ModerncvBankingLatexRenderer } from '@yamlresume/core';
import { parse } from 'yaml';
import { me, publications } from '../src/data/publications.ts';

class CvRenderer extends ModerncvBankingLatexRenderer {
  // The CJK setup is only needed for Chinese, Japanese and Korean resumes.
  renderCTeXConfig() {
    return this.isCJKResume() ? super.renderCTeXConfig() : '';
  }

  getFaIcon(network) {
    return network === 'Google Scholar' ? '{\\small \\faGraduationCap}\\ ' : super.getFaIcon(network);
  }

  renderProfiles() {
    const links = this.resume.content.profiles.map(
      ({ network, label, url }) => `${this.getFaIcon(network)}\\href{${url}}{${label}}`,
    );
    return `\\extrainfo{${links.join(' {} {} {} • {} {} {} \n')}}`;
  }

  renderSummary() {
    return `\\vspace{-1.5em}\n${super.renderSummary()}`;
  }

  entry(date, role, place, location, body) {
    return `\\cventry{${date}}{${role}}{${place}}{\\mdseries ${location}}{}{${body}}`;
  }

  renderEducation() {
    const { education, computed } = this.resume.content;
    const items = education.map((item) =>
      this.entry(item.computed.dateRange, item.computed.degreeAreaAndScore, item.institution, item.location, item.computed.summary),
    );
    return `\\section{${computed.sectionNames.education}}\n\n${items.join('\n\n')}`;
  }

  renderWork() {
    const { work, computed } = this.resume.content;
    const items = work.map((item) =>
      this.entry(item.computed.dateRange, item.position, item.name, item.location, item.computed.summary),
    );
    return `\\section{${computed.sectionNames.work}}\n\n${items.join('\n\n')}`;
  }

  renderPublications() {
    const items = this.resume.content.publications.map(
      ({ name, publisher, url, computed }) => `\\noindent
\\begin{tabular*}{\\textwidth}{@{}p{0.88\\textwidth}@{\\extracolsep{\\fill}}r@{}}
\\raggedright\\hyphenpenalty=10000 \\textbf{\\href{${url}}{${name}}} & \\textit{${computed.releaseDate}} \\\\
\\multicolumn{2}{@{}p{\\textwidth}@{}}{\\textit{${computed.summary}.} ${publisher}.}
\\end{tabular*}
\\vspace{0.35em}`,
    );
    return `\\section{${this.resume.content.computed.sectionNames.publications}}\n\n${items.join('\n\n')}`;
  }
}

const resume = parse(readFileSync('cv/resume.yml', 'utf8'));
resume.content.publications = publications.map(({ title, authors, venue, year, url }) => ({
  name: title,
  publisher: venue,
  releaseDate: String(year),
  url,
  summary: authors.map((author) => (author === me ? `**${author}**` : author)).join(', '),
}));

const dir = mkdtempSync(join(tmpdir(), 'cv-'));
// The template leaves the title shown on the browser tab half empty.
const title = `\\hypersetup{pdftitle={${resume.content.basics.name}, CV}}`;
const tex = new CvRenderer(resume, 0).render().replace('\\begin{document}', (begin) => `${begin}\n${title}`);
writeFileSync(join(dir, 'cv.tex'), tex);
execFileSync('tectonic', ['--chatter', 'minimal', join(dir, 'cv.tex')], { stdio: ['ignore', 'ignore', 'inherit'] });
copyFileSync(join(dir, 'cv.pdf'), 'cv/cv.pdf');
console.log('cv/cv.pdf');
