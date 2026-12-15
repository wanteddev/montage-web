import { Box } from '@montage-ui/engine';
import { forwardRef } from 'react';

import type { SxProp } from '@montage-ui/engine';
import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'svg'> & {
  sx?: SxProp;
};

/**
 * 정상적으로 확인된 상태를 표현합니다.
 * 키워드: 체크, 확인, Check, Checked, Confirm
 * 속성: Outlined
 */
const IconCircleCheck = forwardRef<SVGSVGElement, Props>((props, ref) => {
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
        d="M16.6467 9.87555C16.9924 9.51839 16.9831 8.94862 16.626 8.60292C16.2688 8.25723 15.6991 8.26652 15.3534 8.62367L10.6774 13.4546L8.64761 11.3518C8.3024 10.9942 7.73264 10.9841 7.37502 11.3293C7.0174 11.6746 7.00733 12.2443 7.35254 12.6019L10.029 15.3747C10.1985 15.5502 10.4319 15.6494 10.6759 15.6496C10.9199 15.6498 11.1535 15.5509 11.3232 15.3755L16.6467 9.87555Z"
        fill="currentColor"
      />
      <path
        d="M12.0001 2.09961C6.53246 2.09961 2.1001 6.53199 2.1001 11.9996C2.1001 17.4672 6.53246 21.8996 12.0001 21.8996C17.4677 21.8996 21.9 17.4672 21.9 11.9996C21.9 6.53199 17.4677 2.09961 12.0001 2.09961ZM3.90009 11.9996C3.90009 7.5261 7.52657 3.89961 12.0001 3.89961C16.4735 3.89961 20.1 7.5261 20.1 11.9996C20.1 16.4731 16.4735 20.0996 12.0001 20.0996C7.52657 20.0996 3.90009 16.4731 3.90009 11.9996Z"
        fillRule="evenodd"
        clipRule="evenodd"
        fill="currentColor"
      />
    </Box>
  );
});

export default IconCircleCheck;
