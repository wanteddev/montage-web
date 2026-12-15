import { Box } from '@montage-ui/engine';
import { forwardRef } from 'react';

import type { SxProp } from '@montage-ui/engine';
import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'svg'> & {
  sx?: SxProp;
};

/**
 * 유틸리티를 표현합니다.
 * 키워드: 공구, Utility
 * 속성: Solid
 */
const IconUtilityFill = forwardRef<SVGSVGElement, Props>((props, ref) => {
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
        d="M16.6831 1.93254C17.4074 2.04638 17.5828 2.91808 17.0643 3.43653L14.8159 5.68491C14.3835 6.11737 14.383 6.81913 14.8152 7.25173L16.2391 8.67561C16.6717 9.10774 17.3735 9.10729 17.8059 8.67492L20.0495 6.43137C20.5686 5.91223 21.4417 6.08969 21.5535 6.81531C21.8414 8.68515 21.2446 10.6898 19.774 12.1607C17.8972 14.0375 15.1513 14.4913 12.9252 13.5004L6.17666 20.249C5.36282 21.0626 4.0433 21.0626 3.22946 20.249C2.41563 19.4351 2.41577 18.1157 3.22946 17.3018L9.98012 10.5511C8.99243 8.32596 9.44606 5.58299 11.3211 3.70791C12.7964 2.23292 14.8086 1.63808 16.6831 1.93254Z"
        fill="currentColor"
      />
    </Box>
  );
});

export default IconUtilityFill;
