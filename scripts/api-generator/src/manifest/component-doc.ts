export type ComponentDoc = {
  description: string;
  guidelines: Array<string>;
  examples: Array<string>;
};

/** The JSDoc block written directly above `const <name> =`. */
export const findJsDoc = (source: string, name: string) =>
  source.match(
    new RegExp(
      `/\\*\\*((?:(?!\\*/)[\\s\\S])*)\\*/\\s*(?:export\\s+)?const ${name}\\b`,
    ),
  )?.[1];

const unwrap = (text: string) => text.replace(/\s*\n\s*/g, ' ').trim();

/**
 * Reads a component's JSDoc into what the manifest carries: the opening text
 * is the description, each `-` item under `@remarks` is a guideline, and each
 * `@example` is one example with its code fence removed.
 */
export const parseComponentDoc = (jsdoc: string): ComponentDoc => {
  const body = jsdoc
    .split('\n')
    .map((line) => line.replace(/^\s*\* ?/, ''))
    .join('\n');
  const [opening = '', ...tags] = body.split(/^@(?=\w)/m);
  const guidelines: Array<string> = [];
  const examples: Array<string> = [];

  for (const tag of tags) {
    const [, name = '', content = ''] = tag.match(/^(\w+)\s*([\s\S]*)$/) ?? [];

    if (name === 'remarks') {
      guidelines.push(...content.split(/^- /m).map(unwrap).filter(Boolean));
    }

    if (name === 'example') {
      examples.push(
        content
          .replace(/^```\w*\n/, '')
          .replace(/\n```\s*$/, '')
          .trim(),
      );
    }
  }

  return { description: unwrap(opening), guidelines, examples };
};
