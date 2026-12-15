import { Box } from '@montage-ui/engine';
import { forwardRef } from 'react';

import type { SxProp } from '@montage-ui/engine';
import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'svg'> & {
  sx?: SxProp;
};

/**
 * 북마크나 저장을 표시할 때 사용합니다.
 * 키워드: 북마크, Bookmark, Save, 저장, 추가, Add
 * 속성: Solid
 */
const IconBookmarkFill = forwardRef<SVGSVGElement, Props>((props, ref) => {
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
        d="M15.002 2.59985C15.6868 2.59985 16.2549 2.59926 16.7168 2.63696C17.1892 2.67559 17.6306 2.75935 18.0459 2.97095C18.6851 3.29689 19.2054 3.81699 19.5313 4.4563C19.7427 4.87157 19.8266 5.31304 19.8652 5.7854C19.9029 6.24727 19.9023 6.81547 19.9023 7.50024V21.5002C19.9022 21.8251 19.7264 22.125 19.4434 22.2844C19.1603 22.4437 18.8129 22.438 18.5352 22.2698L12.002 18.303L5.46875 22.2698C5.19107 22.4382 4.84367 22.4435 4.56055 22.2844C4.2774 22.125 4.1017 21.8251 4.10156 21.5002V7.50024C4.10156 6.81543 4.10099 6.24728 4.13867 5.7854C4.17728 5.31292 4.26105 4.87167 4.47266 4.4563C4.79858 3.81683 5.31853 3.29687 5.95801 2.97095C6.37337 2.75934 6.81463 2.67557 7.28711 2.63696C7.74899 2.59928 8.31714 2.59985 9.00195 2.59985H15.002Z"
        fill="currentColor"
      />
    </Box>
  );
});

export default IconBookmarkFill;
