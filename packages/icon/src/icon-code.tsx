import { Box } from '@montage-ui/engine';
import { forwardRef } from 'react';

import type { SxProp } from '@montage-ui/engine';
import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'svg'> & {
  sx?: SxProp;
};

/**
 * 에디터 등에서 코드 에디터를 여는 기능을 지칭할 때 사용합니다.
 * 키워드: 코드, 에디터, Editor, Code
 * 속성: Outlined
 */
const IconCode = forwardRef<SVGSVGElement, Props>((props, ref) => {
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
        d="M13.0173 4.67233C13.138 4.19039 13.627 3.89759 14.109 4.01803C14.5911 4.13869 14.8839 4.62769 14.7633 5.10983L11.1637 19.5092C11.0429 19.9911 10.554 20.284 10.0719 20.1635C9.59026 20.0428 9.29751 19.5546 9.41764 19.0727L13.0173 4.67233Z"
        fill="currentColor"
      />
      <path
        d="M6.95475 6.95455C7.3061 6.60331 7.87574 6.60351 8.22721 6.95455C8.57832 7.30606 8.57856 7.87664 8.22721 8.22799L4.36393 12.0903L8.22721 15.9546C8.57831 16.3061 8.57856 16.8757 8.22721 17.227C7.87586 17.5783 7.30622 17.5781 6.95475 17.227L2.45475 12.727C2.10372 12.3755 2.10353 11.8059 2.45475 11.4546L6.95475 6.95455Z"
        fill="currentColor"
      />
      <path
        d="M15.9548 6.95455C16.3062 6.60351 16.8759 6.60331 17.2272 6.95455L21.7272 11.4546C22.0782 11.8059 22.0782 12.3756 21.7272 12.727L17.2272 17.227C16.8758 17.5782 16.3062 17.5781 15.9548 17.227C15.6033 16.8756 15.6034 16.306 15.9548 15.9546L19.818 12.0903L15.9548 8.22799C15.6033 7.87657 15.6034 7.30604 15.9548 6.95455Z"
        fill="currentColor"
      />
    </Box>
  );
});

export default IconCode;
