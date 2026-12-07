import { findJsDoc, parseComponentDoc } from './component-doc';

const source = `import { forwardRef } from 'react';

/**
 * The full wordmark, drawn as
 * an inline SVG.
 *
 * @remarks
 * - Use it as it is.
 * - Pass \`aria-label\` when the logo is the only content of
 *   a landmark element.
 *
 * @example
 * \`\`\`tsx
 * import { LogoWanted } from '@montage-ui/brand';
 *
 * <LogoWanted />
 * \`\`\`
 *
 * @example
 * \`\`\`tsx
 * <LogoWanted width={168} />
 * \`\`\`
 */
const LogoWanted = forwardRef(() => null);
`;

describe('component doc', () => {
  it('reads description, guidelines and examples from the JSDoc above the component', () => {
    expect(parseComponentDoc(findJsDoc(source, 'LogoWanted')!)).toEqual({
      description: 'The full wordmark, drawn as an inline SVG.',
      guidelines: [
        'Use it as it is.',
        'Pass `aria-label` when the logo is the only content of a landmark element.',
      ],
      examples: [
        "import { LogoWanted } from '@montage-ui/brand';\n\n<LogoWanted />",
        '<LogoWanted width={168} />',
      ],
    });
  });

  it('finds nothing above a component that has no JSDoc', () => {
    expect(findJsDoc('const LogoWanted = 1;', 'LogoWanted')).toBeUndefined();
  });
});
