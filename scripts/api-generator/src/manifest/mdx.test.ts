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
