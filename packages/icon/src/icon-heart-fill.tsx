import { Box } from '@montage-ui/engine';
import { forwardRef } from 'react';

import type { SxProp } from '@montage-ui/engine';
import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'svg'> & {
  sx?: SxProp;
};

/**
 * 내용을 좋아할 때 사용합니다.
 * 키워드: 하트 아이콘, 좋아요, Heart, Like, Liked, 따봉, 최고, 굿
 * 속성: Solid
 */
const IconHeartFill = forwardRef<SVGSVGElement, Props>((props, ref) => {
  return (
    <Box
      as="svg"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      ref={ref}
      {...props}
    >
      <path
        d="M14.2238 3.05141C15.4396 2.61631 16.7638 2.58576 17.9983 2.96449C19.2327 3.3433 20.3119 4.11089 21.0744 5.15297C21.8351 6.19277 22.2404 7.45074 22.2297 8.73891L22.2258 8.98207C22.1459 11.4779 20.846 13.6455 19.1965 15.5211C17.4957 17.455 15.3062 19.2045 13.425 20.7721L13.424 20.7711C13.0117 21.1481 12.4747 21.2995 12.0012 21.2995C11.5274 21.2994 10.9897 21.1486 10.5774 20.7711C8.69621 19.2035 6.50762 17.455 4.80685 15.5211C3.10399 13.5848 1.77376 11.3374 1.77364 8.73891C1.76295 7.45082 2.16731 6.19274 2.92794 5.15297C3.69043 4.11084 4.77063 3.34331 6.00509 2.96449C7.23956 2.58584 8.5638 2.61625 9.7795 3.05141C10.6202 3.35238 11.3776 3.83618 12.0012 4.46156C12.6248 3.83612 13.3831 3.3524 14.2238 3.05141Z"
        fill="currentColor"
      />
    </Box>
  );
});

export default IconHeartFill;
