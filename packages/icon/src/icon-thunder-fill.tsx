import { Box } from '@montage-ui/engine';
import { forwardRef } from 'react';

import type { SxProp } from '@montage-ui/engine';
import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'svg'> & {
  sx?: SxProp;
};

/**
 * 번개처럼 빠른 상태 및 연상되는 기능을 표현합니다.
 * 키워드: Lightning, Zap, Thunder, 번개, 빠름, 우사인볼트, Volt, Fast
 * 속성: Solid
 */
const IconThunderFill = forwardRef<SVGSVGElement, Props>((props, ref) => {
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
        d="M12.2901 1.44895C12.5384 1.12886 12.9703 1.01419 13.3448 1.16867C13.7191 1.32359 13.9447 1.70999 13.8946 2.11203L13.0216 9.10031H16.2218C16.8583 9.10031 17.399 9.10013 17.8194 9.1384C18.2247 9.17535 18.699 9.259 19.085 9.56418C19.5948 9.9674 19.8951 10.5803 19.9014 11.2302C19.906 11.7223 19.6821 12.1489 19.463 12.4919C19.2356 12.8477 18.9038 13.2738 18.5137 13.7771L11.713 22.5525C11.4648 22.8725 11.0327 22.987 10.6583 22.8327C10.2837 22.678 10.0584 22.2915 10.1085 21.8894L10.9815 14.9011H7.78132C7.14477 14.9011 6.60414 14.9012 6.18367 14.863C5.77839 14.8261 5.30411 14.7423 4.91804 14.4372C4.40813 14.034 4.10801 13.4212 4.10163 12.7712C4.09697 12.279 4.32094 11.8525 4.54011 11.5095C4.76748 11.1537 5.0993 10.7276 5.48933 10.2243L12.2901 1.44895Z"
        fill="currentColor"
      />
    </Box>
  );
});

export default IconThunderFill;
