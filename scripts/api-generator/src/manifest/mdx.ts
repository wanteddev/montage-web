import type { ManifestSection } from '../../../../packages/cli/src/manifest/types';

export type ParsedGuide = {
  frontmatter: Record<string, string | undefined>;
  sections: Array<ManifestSection>;
  /** Component names referenced by `<PropsTable component="…" />`. */
  documentedComponents: Array<string>;
};

const FRONTMATTER = /^---\n([\s\S]*?)\n---\n?/;
// The demo source is a template literal, so a backtick inside it is escaped.
// Other props (`defaultIsTransparent`) may come before or after `code`.
const DEMO = /<Demo\b[^>]*?\bcode=\{`((?:\\[\s\S]|[^`\\])*)`\}[^>]*\/>/g;
const PROPS_TABLE = /<PropsTable\s+component="([^"]+)"[^>]*\/>/g;
const HEADING = /^(#{2,4})\s+(.+)$/;
const EXAMPLE_MARKER = /^@@EXAMPLE:(\d+)@@$/;
// A docs-only widget on its own line (`<TypographyVariantsGrid />`) renders nothing here.
const DOCS_WIDGET = /^<[A-Z]\w*\b[^>]*\/>$/;

const parseFrontmatter = (source: string) => {
  const frontmatter: Record<string, string | undefined> = {};

  for (const line of source.split('\n')) {
    const separator = line.indexOf(':');

    if (separator === -1) continue;

    frontmatter[line.slice(0, separator).trim()] = line
      .slice(separator + 1)
      .trim()
      .replace(/^(['"])(.*)\1$/, '$2')
      .replace(/\s*\\n\s*/g, ' ');
  }

  return frontmatter;
};

const unescapeTemplateLiteral = (code: string) =>
  code.replace(/\\([\s\S])/g, '$1');

const cleanText = (lines: Array<string>) =>
  lines
    .join('\n')
    .replace(/<br\s*\/?>/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

export const parseGuide = (source: string): ParsedGuide => {
  const match = source.match(FRONTMATTER);
  const frontmatter = match ? parseFrontmatter(match[1]!) : {};

  const examples: Array<string> = [];
  const documentedComponents: Array<string> = [];

  const body = source
    .slice(match ? match[0].length : 0)
    .replace(DEMO, (_, code: string) => {
      examples.push(unescapeTemplateLiteral(code).trim());

      return `\n@@EXAMPLE:${examples.length - 1}@@\n`;
    })
    .replace(PROPS_TABLE, (_, component: string) => {
      documentedComponents.push(component);

      return '';
    });

  const sections: Array<ManifestSection> = [];
  let current = { title: '', level: 1, lines: [] as Array<string> };
  let currentExamples: Array<string> = [];
  let inCodeFence = false;

  const flush = () => {
    const text = cleanText(current.lines);

    if (text || currentExamples.length > 0) {
      sections.push({
        title: current.title,
        level: current.level,
        text,
        examples: currentExamples,
      });
    }
  };

  for (const line of body.split('\n')) {
    if (line.trimStart().startsWith('```')) {
      inCodeFence = !inCodeFence;
    }

    const heading = inCodeFence ? null : line.match(HEADING);

    if (heading) {
      flush();
      current = {
        title: heading[2]!.trim(),
        level: heading[1]!.length,
        lines: [],
      };
      currentExamples = [];
      continue;
    }

    const example = line.match(EXAMPLE_MARKER);

    if (example) {
      currentExamples.push(examples[Number(example[1])]!);
      continue;
    }

    if (!inCodeFence && DOCS_WIDGET.test(line.trim())) continue;

    current.lines.push(line);
  }

  flush();

  return { frontmatter, sections, documentedComponents };
};
