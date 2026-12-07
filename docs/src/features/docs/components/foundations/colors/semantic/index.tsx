'use client';
import { FlexBox, Typography, useTheme } from '@montage-ui/core';
import { capitalCase } from 'change-case';
import { Fragment } from 'react';

import { Heading2 } from '@/features/docs/components/mdx/section/layout';

// One source for this page and for the token reference the CLI and MCP serve.
import groups from '../../../../../../../data/foundations/semantic-colors.json';
import { Palette, PaletteItem } from '../palette';

const getGroup = (semantic: object, path: string) =>
  path
    .split('.')
    .reduce<unknown>(
      (value, key) => (value as Record<string, unknown>)[key],
      semantic,
    ) as object;

const FoundationsColorsSemantic = () => {
  const theme = useTheme();

  const renderPalette = <T extends object>(object: T, group: string) => {
    return (
      <Palette sx={{ marginTop: '20px' }}>
        {Object.keys(object)
          .sort((a, b) => Number(b) - Number(a))
          .map((color) => (
            <FlexBox flexDirection="column" gap="4px" key={color}>
              <PaletteItem
                group={group}
                token={color}
                tokenPrefix="color-semantic"
                color={object[color as keyof T] as string}
              />
              <Typography
                variant="caption2"
                weight="bold"
                color="semantic.foreground.neutral.tertiary"
                as="p"
                align="left"
                sx={{ '&&': { maxWidth: 'unset' } }}
              >
                {capitalCase(color)}
              </Typography>
            </FlexBox>
          ))}
      </Palette>
    );
  };

  return (
    <>
      {groups.map(({ path, title, description }, index) => (
        <Fragment key={path}>
          <Heading2
            content={title}
            sx={
              index === 0
                ? { '&&:first-of-type': { marginTop: '0px' } }
                : { marginTop: '120px' }
            }
          />

          <p>{description}</p>

          {renderPalette(
            getGroup(theme.semantic, path),
            path.replaceAll('.', '-'),
          )}
        </Fragment>
      ))}
    </>
  );
};

export default FoundationsColorsSemantic;
