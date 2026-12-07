import { parseGuide } from './mdx';

const source = `---
title: Button
description: First line. \\n Second line.
---

Intro text.

## Variants

### Solid

Use \`solid\`.<br/>Second sentence.

<Demo code={\`const label = \\\`Save \\\${count}\\\`;

## not a heading\`}
/>

## API

<PropsTable component="Button" />
<PropsTable component="ButtonGroup" />
`;

it('extracts a demo whose code prop is not the first prop', () => {
  const { sections } = parseGuide(
    '## Transparent\n\n<Demo\n  defaultIsTransparent\n  code={`<ActionArea />`}\n/>\n\n<Demo code={`<B />`} hideToolbar />\n',
  );

  expect(sections).toEqual([
    {
      title: 'Transparent',
      level: 2,
      text: '',
      examples: ['<ActionArea />', '<B />'],
    },
  ]);
});

it('drops a docs-only widget line but keeps the same tag inside a code fence', () => {
  const { sections } = parseGuide(
    '## Variants\n\nBefore.\n\n<TypographyVariantsGrid />\n\n```tsx\n<Divider />\n```\n',
  );

  expect(sections[0]?.text).toBe('Before.\n\n```tsx\n<Divider />\n```');
});

describe('parseGuide', () => {
  const guide = parseGuide(source);

  it('reads frontmatter and joins escaped line breaks', () => {
    expect(guide.frontmatter).toEqual({
      title: 'Button',
      description: 'First line. Second line.',
    });
  });

  it('attaches each demo to the section it sits in, unescaped', () => {
    expect(guide.sections).toEqual([
      { title: '', level: 1, text: 'Intro text.', examples: [] },
      {
        title: 'Solid',
        level: 3,
        text: 'Use `solid`.\nSecond sentence.',
        examples: ['const label = `Save ${count}`;\n\n## not a heading'],
      },
    ]);
  });

  it('collects the components the page documents and drops the tables', () => {
    expect(guide.documentedComponents).toEqual(['Button', 'ButtonGroup']);
  });
});
