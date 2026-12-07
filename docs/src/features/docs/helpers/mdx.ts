import { existsSync, globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import matter from 'gray-matter';
import { serialize } from 'next-mdx-remote/serialize';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';

import { remarkPropsTable, remarkStyle, remarkTable } from './remark';

import type { Frontmatter } from '@/features/docs/types';

const ROOT_PATH = process.cwd();
const DATA_PATH = join(ROOT_PATH, 'data');
/** Guides written for coding agents. They ship in the core manifest and are not pages of this site. */
const AGENT_GUIDES_PATH = join(DATA_PATH, 'agent-guides');

const makeSlug = (filePath: string) => {
  return {
    slug: filePath
      .replace(`${DATA_PATH}/`, '')
      .replace(/\.mdx|\.md$/, '')
      .replace(/\/index$/, '')
      .split('/'),
    originSlug: filePath
      .replace(`${DATA_PATH}/`, '')
      .replace(/\.mdx|\.md$/, '')
      .split('/'),
  };
};

const getFilePaths = (slug: Array<string>) => [
  join(DATA_PATH, `${slug.join('/')}.mdx`),
  join(DATA_PATH, `${slug.join('/')}.md`),
  join(DATA_PATH, `${slug.join('/')}/index.md`),
  join(DATA_PATH, `${slug.join('/')}/index.mdx`),
];

export const getFrontmatterBySlug = async (slug: Array<string>) => {
  const filePaths = getFilePaths(slug);

  const filePath = filePaths.find((path) => existsSync(path));

  if (!filePath) {
    throw new Error(`File not found for slug: ${slug.join('/')}`);
  }

  const { data } = matter(readFileSync(filePath, 'utf8'));

  return {
    ...data,
    ...makeSlug(filePath),
  } as Frontmatter;
};

export const getAllFrontmatter = async () => {
  const paths = globSync(`${DATA_PATH}/**/*.{mdx,md}`).filter(
    (filePath) => !filePath.startsWith(`${AGENT_GUIDES_PATH}/`),
  );

  return paths.map((filePath) => {
    const source = readFileSync(join(filePath), 'utf8');
    const { data } = matter(source);

    return {
      ...(data as Frontmatter),
      ...makeSlug(filePath),
    } as Frontmatter;
  });
};

/**
 * https://github.com/mdx-js/mdx/issues/2574
 */
const preprocessDemoCode = (source: string): string => {
  return source.replace(
    /<Demo\s+code=\{`([^`]*)`\}/g,
    (match, codeContent: string) => {
      const lines = codeContent.split('\n');
      const processedLines = lines.map((line) => {
        // 줄의 시작 공백이 2개 이상이면 2개 추가
        const spaceMatch = line.match(/^( {2,})/);
        if (spaceMatch) {
          return '  ' + line;
        }
        return line;
      });
      return `<Demo code={\`${processedLines.join('\n')}\`}`;
    },
  );
};

/**
 * 테이블 셀 내의 제네릭 타입 표현을 이스케이프 처리
 */
const preprocessGenericTypes = (source: string): string => {
  return source.replace(/(\|[^|\n]*?)(<|>)([^|\n]*?)(?=\|)/g, (match) => {
    return match.replace(/</g, '\\<').replace(/>/g, '\\>');
  });
};

export const getSourceBySlug = async (slug: Array<string>) => {
  const filePaths = getFilePaths(slug);

  const filePath = filePaths.find((path) => existsSync(path));

  if (!filePath) {
    throw new Error(`File not found for slug: ${slug.join('/')}`);
  }

  const source = preprocessDemoCode(
    preprocessGenericTypes(readFileSync(filePath, 'utf8')),
  );

  return serialize<unknown, Frontmatter>(source, {
    parseFrontmatter: true,
    blockJS: false,
    mdxOptions: {
      rehypePlugins: [rehypeSlug],
      remarkPlugins: [remarkGfm, remarkStyle, remarkTable, remarkPropsTable],
    },
  });
};
