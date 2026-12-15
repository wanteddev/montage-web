import { Box } from '@montage-ui/engine';
import { forwardRef } from 'react';

import type { SxProp } from '@montage-ui/engine';
import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'svg'> & {
  sx?: SxProp;
};

/**
 * 알리는 상황에서 사용합니다.
 * 키워드: Announcement
 * 속성: Solid
 */
const IconMegaphoneFill = forwardRef<SVGSVGElement, Props>((props, ref) => {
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
        d="M16.8467 2.85575C18.1609 2.31147 19.5125 3.27191 19.5127 4.61649V17.3343C19.5124 18.6787 18.1608 19.6391 16.8467 19.095L9.22754 16.0901L9.82715 18.2122L9.83008 18.221L9.83203 18.2298C9.92355 18.5808 9.94012 18.9402 9.87793 19.2981C9.81357 19.6678 9.65752 20.0049 9.4541 20.2884L9.45508 20.2893C9.45164 20.2942 9.44676 20.2991 9.44336 20.304C9.44094 20.3075 9.43901 20.3123 9.43652 20.3157L9.43555 20.3147C9.2131 20.6296 8.92269 20.864 8.6123 21.0266C8.28358 21.1987 7.92446 21.2923 7.56641 21.3079L7.54688 21.3089H6.50195C5.93991 21.3186 5.37814 21.1302 4.93457 20.7659C4.51158 20.4184 4.18804 19.9309 4.07422 19.346L3.24023 15.7132C2.85638 15.5303 2.50272 15.2822 2.19629 14.9759C1.48918 14.2686 1.08998 13.309 1.08984 12.3089V9.64188C1.08993 8.64162 1.48899 7.68219 2.19629 6.97489C2.90361 6.2677 3.86307 5.86946 4.86328 5.86942H9.20508L16.8467 2.85575Z"
        fill="currentColor"
      />
      <path
        d="M21.1133 7.91629C22.1865 8.51413 22.9129 9.6593 22.9131 10.9749C22.9131 12.2908 22.1867 13.4367 21.1133 14.0345V7.91629Z"
        fill="currentColor"
      />
    </Box>
  );
});

export default IconMegaphoneFill;
