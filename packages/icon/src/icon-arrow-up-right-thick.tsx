import { Box } from '@montage-ui/engine';
import { forwardRef } from 'react';

import type { SxProp } from '@montage-ui/engine';
import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'svg'> & {
  sx?: SxProp;
};

/**
 * 오른쪽 위쪽 화살표를 표현합니다. 외부 링크로 연결되거나 새 창으로 이동을 표현합니다.
 * 키워드: Thick, 애로우, Arrow, 화살표, 꺽쇠, Outward, 오른쪽 위, 대각선, Right, External Link, 링크, 새창, New Window, 외부링크, 바로가기, 이동, 화살표
 * 속성: Outlined
 */
const IconArrowUpRightThick = forwardRef<SVGSVGElement, Props>((props, ref) => {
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
        d="M17.163 5.54004C17.8808 5.54024 18.4628 6.122 18.4628 6.83984V16.4893C18.4628 17.2071 17.8808 17.7889 17.163 17.7891C16.445 17.7891 15.8622 17.2072 15.8622 16.4893V9.97852L7.75771 18.083C7.25008 18.5904 6.42745 18.5904 5.91982 18.083C5.41214 17.5753 5.41214 16.7518 5.91982 16.2441L14.0243 8.13965H7.51357C6.7956 8.13965 6.21279 7.55781 6.21279 6.83984C6.21279 6.12187 6.7956 5.54004 7.51357 5.54004L17.163 5.54004Z"
        fill="currentColor"
      />
    </Box>
  );
});

export default IconArrowUpRightThick;
