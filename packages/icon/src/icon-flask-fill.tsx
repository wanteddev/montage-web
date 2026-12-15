import { Box } from '@montage-ui/engine';
import { forwardRef } from 'react';

import type { SxProp } from '@montage-ui/engine';
import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'svg'> & {
  sx?: SxProp;
};

/**
 * 실험실을 표현합니다.
 * 키워드: 실험실, Flask, 과학, 실험, 플라스크
 * 속성: Solid
 */
const IconFlaskFill = forwardRef<SVGSVGElement, Props>((props, ref) => {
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
        d="M15.7495 3.48047C16.2464 3.48053 16.6498 3.88395 16.6499 4.38086C16.6499 4.87788 16.2465 5.28119 15.7495 5.28125H14.9009V11.0117L19.4556 15.5869C19.9755 16.1093 20.41 16.5442 20.7124 16.9072C20.9959 17.2476 21.307 17.686 21.3482 18.2178C21.4009 18.903 21.1228 19.5724 20.6001 20.0186C20.1941 20.3649 19.6636 20.453 19.2222 20.4922C18.7515 20.5339 18.1371 20.5332 17.3999 20.5332H6.60304C5.86604 20.5332 5.2514 20.5339 4.78077 20.4922C4.39441 20.4579 3.93964 20.3862 3.56007 20.1367L3.40284 20.0186L3.30812 19.9326C2.84674 19.489 2.60531 18.8604 2.65479 18.2178C2.69598 17.6859 3.007 17.2476 3.29054 16.9072C3.59298 16.5442 4.02751 16.1093 4.54737 15.5869L9.10108 11.0127V5.28125H8.24952C7.75247 5.28125 7.34913 4.87792 7.34913 4.38086C7.34926 3.88392 7.75255 3.48047 8.24952 3.48047H15.7495Z"
        fill="currentColor"
      />
    </Box>
  );
});

export default IconFlaskFill;
