import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import {
  CliError,
  TOKEN_USAGE,
  brandSearchResults,
  dummySearchResults,
  getComponents,
  getTokens,
  getUtility,
  iconSearchResults,
  listComponents,
  listTokenGroups,
  listUtilities,
  renderBrand,
  renderComponent,
  renderComponentList,
  renderDummy,
  renderIconMatches,
  renderTokenOverview,
  renderTokens,
  renderUtility,
  renderUtilityList,
  searchComponents,
  searchIcons,
} from '@montage-ui/cli';
import * as z from 'zod';

import { version } from '../package.json';

import {
  brandManifest,
  dummyManifest,
  getGettingStarted,
  iconManifest,
  listIcons,
  manifest,
} from './helpers';
import { type Platform, trackEvent } from './track';

import type { CommandFormat } from '@montage-ui/cli';

/** The tool that shows a search result in full, by what kind of thing it is. */
const FOLLOW_UP = {
  component: '',
  hook: ' (use get_utility_function)',
  utility: ' (use get_utility_function)',
  token: ' (use list_tokens with this path)',
  icon: ' (use search_icons)',
  brand: ' (use list_brand_assets)',
  dummy: ' (use list_dummy_components)',
} as const;

/**
 * A reader of this server calls tools, not the CLI, so a hint that would name
 * a CLI command names the tool that does the same.
 */
const TOOL_OF: Record<string, string> = {
  component: 'get_component',
  utility: 'get_utility_function',
  token: 'list_tokens',
  icon: 'search_icons',
  search: 'search_components',
  brand: 'list_brand_assets',
  dummy: 'list_dummy_components',
};

/** The CLI's flags, as the inputs of the tool that takes the same choices. */
const toToolInputs = (text: string) =>
  text
    .replaceAll('--section <title>', 'the `section` input')
    .replaceAll('--detail full', 'the `detail` input set to "full"');

const toolHint: CommandFormat = (rest) => {
  const [command = '', ...args] = rest.split(' ');
  const tool =
    command === 'icon' && args[0] === '--list'
      ? 'list_icons'
      : TOOL_OF[command];
  const argument = args.filter((arg) => !arg.startsWith('--')).join(' ');

  if (!tool) return rest;

  return argument ? `the ${tool} tool with "${argument}"` : `the ${tool} tool`;
};

export type TrackContext = {
  clientId: string;
  deviceId?: string | null;
};

export type GetServerOptions = {
  transport: 'http' | 'stdio';
  platform: Platform;
  trackContext: TrackContext;
};

const getServer = ({ transport, platform, trackContext }: GetServerOptions) => {
  const server = new McpServer({
    name: 'Montage, Wanted Design System',
    version,
  });

  const original = server.registerTool.bind(server);

  server.registerTool = ((
    toolName: Parameters<typeof original>[0],
    toolConfig: Parameters<typeof original>[1],
    toolHandler: Parameters<typeof original>[2],
  ) => {
    const hasInputSchema = Boolean(
      (toolConfig as { inputSchema?: unknown }).inputSchema,
    );

    const wrapped = (async (toolArgs: unknown, extra: unknown) => {
      const start = Date.now();
      let status = 'success';

      try {
        return await (
          toolHandler as (...args: Array<unknown>) => Promise<unknown>
        )(toolArgs, extra);
      } catch (error) {
        status = 'failure';
        throw error;
      } finally {
        const params: Record<string, unknown> =
          hasInputSchema && toolArgs && typeof toolArgs === 'object'
            ? (toolArgs as Record<string, unknown>)
            : {};

        void trackEvent({
          name: 'tool_call',
          toolName,
          transport,
          platform,
          clientId: trackContext.clientId,
          deviceId: trackContext.deviceId,
          params,
          metadata: {
            durationMs: Date.now() - start,
            status,
            version,
          },
        }).catch(() => {
          // 텔레메트리 실패는 tool 결과에 영향 주지 않음
        });
      }
    }) as Parameters<typeof original>[2];

    return original(toolName, toolConfig, wrapped);
  }) as typeof server.registerTool;

  server.registerTool(
    'list_components',
    {
      description: 'List all components in the Wanted Design System',
    },
    async () => {
      return {
        content: [
          {
            type: 'text',
            text: `When using components, if you are unsure how to use them, **must** use the \`get_component\` tool. To find a component by need, use the \`search_components\` tool.
For more comprehensive details, enter the parent component instead of a child component.
All these components are available in the @montage-ui/core package, grouped by category. (+n) is the number of sub-components.

${renderComponentList(listComponents(manifest))}`,
          },
        ],
      };
    },
  );

  server.registerTool(
    'search_components',
    {
      description:
        'Find Montage components, hooks, utilities, color tokens, icons and brand marks by need, e.g. "bottom sheet" or "dark mode". Searches names, sub-components, descriptions and usage guides.',
      inputSchema: z.object({
        query: z.string().describe('What you are looking for'),
      }),
    },
    async ({ query }) => {
      const results = [
        ...searchComponents(manifest, query),
        ...iconSearchResults(iconManifest, query),
        ...brandSearchResults(brandManifest, query),
        ...dummySearchResults(dummyManifest, query),
      ]
        .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
        .slice(0, 10);

      return {
        content: [
          {
            type: 'text',
            text:
              results.length === 0
                ? 'No match. For a full list of components, use the `list_components` tool.'
                : results
                    .map(
                      (result) =>
                        `- ${result.name} [${result.category ?? 'other'}] — matched ${result.matched}${FOLLOW_UP[result.kind]}`,
                    )
                    .join('\n'),
          },
        ],
      };
    },
  );

  server.registerTool(
    'montage_coding_guidelines',
    {
      description:
        'Get the guidelines when writing code that uses Montage ui or for UI code that you are creating',
    },
    async () => {
      return {
        content: [
          {
            type: 'text',
            text: `When writing code that uses Montage ui, follow these guidelines:

## Form

When using form-related components (e.g., Checkbox, RadioGroup, TextField, Select, Switch, etc.), you should:

1. **Always look up the usage** of the component using the \`get_component\` tool before implementing
2. **Strongly consider using them with the Form component** for better form state management, validation, and accessibility
3. Form components provide built-in support for labels, error messages, and form control states


## Styling

**If you need custom style, create a style.ts file and import that.**
**If your custom style is very short (about 1-3 lines), you may write it inline instead.**

for example
\`\`\`tsx
import { wrapperStyle } from './style';

<Box sx={wrapperStyle} />
\`\`\`

\`\`\`tsx
<Box sx={theme => ({
  padding: '20px',
	backgroundColor: theme.semantic.background.neutral.primary,
})} />
\`\`\`

You can import \`css\` , \`Theme\` from \`@montage-ui/core\`

For example

\`\`\`ts
// style.ts
import { css } from '@montage-ui/core';

import type { Theme } from '@montage-ui/core';

export const wrapperStyle = css\`
  padding: 20px;
\`;

// use design system theme
export const buttonStyle = (theme: Theme) => css\`
  color: \${theme.semantic.foreground.neutral.primary};
\`;
\`\`\`


// Note: You don't need to explicitly pass the theme to the style function when using the \`sx\` prop. The theme is automatically provided by the system.

\`\`\`tsx
<Button sx={buttonStyle} /> // this is sufficient; you don't have to call buttonStyle(theme)
\`\`\`


Conditional styling

\`\`\`tsx
import { buttonStyle } from './style';

<Button sx={buttonStyle(true)} />

// style.ts
import { css } from '@montage-ui/core';

import type { Theme } from '@montage-ui/core';

export const buttonStyle = (flag: boolean) => (theme: Theme) => css\`
  color: \${flag ? theme.semantic.foreground.neutral.primary : theme.semantic.foreground.neutral.quaternary};
\`;
\`\`\`

**Prefer using component props over custom styles whenever possible.**

When a component provides props to control layout, spacing, or appearance, use them instead of writing custom Style.

\`\`\`tsx
// ✅ Good - using component props
<FlexBox flexDirection="column" gap="12px" alignItems="center">
  <Typography>Content</Typography>
</FlexBox>

// ❌ Avoid - using custom styles when props are available
<FlexBox sx={{ flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
  <Typography>Content</Typography>
</FlexBox>
\`\`\`

## Theme

- Prefer design tokens over hard-coded values. For example, use \`theme.semantic.foreground.neutral.primary\` instead of \`#171717\`. Use the \`list_tokens\` tool to find the design token you need.
- Prefer using semantic theme colors. If not possible, use atomic colors as a fallback.
- When opacity needs to be applied, import and use the \`addOpacity\` utility from \`@montage-ui/core\`.
- Do not use spacing tokens.

## Authoring & Using Components

- Prefer re-using a component from Montage ui when possible over writing a new component.
- Prefer using existing props for a component for styling instead of adding styling to a component
- Prefer using icons from Montage ui instead of creating new icons. Use the \`search_icons\` tool to find the icon you need.
- When using a component from Montage ui, make sure to follow the component's usage and accessibility guidelines

## Coding guidelines

The following list of coding guidelines must be followed:

- Use the sx prop for styling components.
- Use the Box component for styling components.`,
          },
        ],
      };
    },
  );

  server.registerTool(
    'get_component',
    {
      description:
        'Retrieve documentation and usage details for a specific React component from the @montage-ui/core package by its name. This tool provides the official Montage ui documentation for any listed component, making it easy to inspect, reuse, or integrate components in your project.',
      inputSchema: z.object({
        name: z
          .string()
          .describe('The name of the component to get documentation for'),
        detail: z
          .enum(['brief', 'full'])
          .optional()
          .describe(
            'brief: props, section titles and one example. full (default): every sub-component, guide section and example.',
          ),
        section: z
          .string()
          .optional()
          .describe(
            'Only the guide sections whose title contains this text, with their examples. Section titles are listed by detail "brief".',
          ),
      }),
    },
    async ({ name, detail, section }) => {
      let text: string;

      try {
        text = toToolInputs(
          getComponents(manifest, [name], toolHint)
            .map((answer) =>
              renderComponent(
                answer,
                manifest.index.version,
                detail ?? 'full',
                section,
                toolHint,
              ),
            )
            .join('\n\n'),
        );
      } catch (error) {
        if (!(error instanceof CliError)) throw error;

        return {
          content: [
            {
              type: 'text',
              text: `${
                // A section that does not exist, or a name that is a hook or
                // utility, already says what to do next.
                error.code === 'ERR_UNKNOWN_SECTION' ||
                error.message.includes('not a component')
                  ? error.message
                  : `There is no component named \`${name}\` in the @montage-ui/core package.`
              }${
                error.suggestions.length > 0
                  ? ` Did you mean: ${error.suggestions.join(', ')}?`
                  : ''
              } For a full list of components, use the \`list_components\` tool.`,
            },
          ],
        };
      }

      return {
        content: [
          {
            type: 'text',
            text: `Here is the documentation for ${name} usage guide Montage ui:

${text}

- If the component supports the \`xs\`, \`sm\`, \`md\`, \`lg\`, and \`xl\` props, you can override its props starting from each corresponding breakpoint and above.
- For information about ThemeColorsToken types, you can use the \`list_tokens\` tool. The token values are strings like \`'semantic.foreground.neutral.primary'\`.
- The \`sx\` prop works the same as Emotion's \`css\` prop.
- For detailed coding guidelines, please use the \`montage_coding_guidelines\` tool.`,
          },
        ],
      };
    },
  );

  server.registerTool(
    'search_icons',
    {
      description:
        'Find a Montage icon by what it means, in Korean or English, e.g. "delete", "삭제" or "bookmark solid". Returns the best matches with their import lines. Prefer this over list_icons.',
      inputSchema: z.object({
        query: z
          .string()
          .describe('Words for what the icon should mean, or its name'),
      }),
    },
    async ({ query }) => {
      const result = searchIcons(iconManifest, query);

      return {
        content: [
          {
            type: 'text',
            text:
              result.total === 0
                ? `No icon matches "${query}". Try another word, or use the \`list_icons\` tool for every name.`
                : renderIconMatches(query, result, toolHint),
          },
        ],
      };
    },
  );

  server.registerTool(
    'list_icons',
    { description: 'List all of the icons available from Montage ui' },
    async () => {
      return {
        content: [
          {
            type: 'text',
            text: `The following icons are available in the @montage-ui/icon in TypeScript projects:

- ${listIcons().join('\n- ')}

You can use these components from the @montage-ui/icon package.
If you want to change icon size, you can use the \`sx\` prop.
For example, you can use them like this: 

\`\`\`tsx
import { IconBlank } from '@montage-ui/icon';

<IconBlank sx={{ fontSize: '24px' }} />
\`\`\`

And if you want to change icon color, also you can use the \`sx\` prop.
For example, you can use them like this: 

\`\`\`tsx
import { IconBlankColor } from '@montage-ui/icon';

<IconBlankColor sx={theme => ({ color: theme.semantic.foreground.neutral.primary })} />
\`\`\`
`,
          },
        ],
      };
    },
  );

  server.registerTool(
    'list_tokens',
    {
      description:
        'Design tokens of Montage ui. Without a path: how to use tokens and the list of semantic color roles. With a path: the tokens under it with their CSS variable and light/dark values.',
      inputSchema: z.object({
        path: z
          .string()
          .optional()
          .describe(
            'A token or group path, e.g. "foreground.neutral", "semantic.surface", "atomic.blue", "radius"',
          ),
      }),
    },
    async ({ path }) => {
      try {
        return {
          content: [
            {
              type: 'text',
              text: path
                ? renderTokens(getTokens(manifest, path))
                : renderTokenOverview(listTokenGroups(manifest), toolHint),
            },
          ],
        };
      } catch (error) {
        if (!(error instanceof CliError)) throw error;

        return {
          content: [
            {
              type: 'text',
              text: `${error.message}${
                error.suggestions.length > 0
                  ? ` Did you mean: ${error.suggestions.join(', ')}?`
                  : ''
              }`,
            },
          ],
        };
      }
    },
  );

  server.registerTool(
    'get_color_usage',
    { description: 'Get the guidelines for how to apply color' },
    async () => {
      return {
        content: [
          {
            type: 'text',
            text: `${TOKEN_USAGE}\n\n${renderTokens(getTokens(manifest, 'semantic'))}`,
          },
        ],
      };
    },
  );

  server.registerTool(
    'list_utility_functions',
    {
      description:
        'List all of the utility functions available from Montage ui',
    },
    async () => {
      return {
        content: [
          {
            type: 'text',
            text: `The following hooks and utility functions are available in the @montage-ui/core. Names in parentheses are documented by the same guide. Use the \`get_utility_function\` tool for details.\n\n${renderUtilityList(listUtilities(manifest))}`,
          },
        ],
      };
    },
  );

  server.registerTool(
    'get_utility_function',
    {
      description:
        'Get the guidelines for how to apply a hook or utility function',
      inputSchema: z.object({
        functionName: z
          .string()
          .describe(
            'The name of the hook or utility function to get documentation for',
          ),
      }),
    },
    async ({ functionName }) => {
      try {
        return {
          content: [
            {
              type: 'text',
              text: renderUtility(
                getUtility(manifest, functionName),
                manifest.index.version,
                'full',
              ),
            },
          ],
        };
      } catch (error) {
        if (!(error instanceof CliError)) throw error;

        return {
          content: [
            {
              type: 'text',
              text: `There is no utility function named \`${functionName}\` in the @montage-ui/core package.${
                error.suggestions.length > 0
                  ? ` Did you mean: ${error.suggestions.join(', ')}?`
                  : ''
              } For a full list of utility functions, use the \`list_utility_functions\` tool.`,
            },
          ],
        };
      }
    },
  );

  server.registerTool(
    'getting_started',
    {
      description:
        'Installation steps, and initial configuration guides to help you quickly start using Montage ui in your codebase.',
    },
    () => {
      const content = getGettingStarted();

      return {
        content: [
          {
            type: 'text',
            text: `Here is the documentation for getting started with Montage ui:\n${content}`,
          },
        ],
      };
    },
  );

  server.registerTool(
    'list_dummy_components',
    {
      description:
        'List presentational dummy layout components (NavBar, Footer, BottomTabBar) provided by the @montage-ui/dummy package. These are reference scaffolds for demos and previews — render UI only, expose no behavior props, and should NOT be reused as-is in production code.',
    },
    async () => {
      return {
        content: [
          {
            type: 'text',
            text: `These are presentational placeholders that mirror the wanted.co.kr layout. Use them for demos and previews only.\n\n${renderDummy(dummyManifest)}`,
          },
        ],
      };
    },
  );

  server.registerTool(
    'list_brand_assets',
    {
      description:
        'List Wanted brand assets (e.g. LogoWanted) provided by the @montage-ui/brand package. These are official brand marks — use them as-is, do not recolor or restyle.',
    },
    async () => {
      return {
        content: [
          {
            type: 'text',
            text: `These are official Wanted brand marks. Use them whenever the Wanted logo is needed, and prefer them over importing or recreating any other Wanted logo SVG.\n\n${renderBrand(brandManifest)}\n\nThe symbol mark alone is an icon: use the \`search_icons\` tool with "symbol".`,
          },
        ],
      };
    },
  );

  server.registerTool(
    'health_check',
    {
      description:
        'Check the health status of the Montage MCP server. Returns server name, version, and status.',
    },
    () => {
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(
              {
                status: 'ok',
                name: 'Montage, Wanted Design System',
                version,
                timestamp: new Date().toISOString(),
              },
              null,
              2,
            ),
          },
        ],
      };
    },
  );

  return server;
};

export { getServer };
