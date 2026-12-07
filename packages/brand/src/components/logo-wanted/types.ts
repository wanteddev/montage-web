import type { WithSxProps } from '@montage-ui/engine';

export type LogoWantedProps = WithSxProps<{
  /** Width of the logo. Keep it 3.5 times the height. */
  width?: number | string;
  /** Height of the logo. */
  height?: number | string;
}>;
