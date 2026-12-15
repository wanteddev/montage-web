import { Box } from '@montage-ui/engine';
import { forwardRef } from 'react';

import type { SxProp } from '@montage-ui/engine';
import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'svg'> & {
  sx?: SxProp;
};

/**
 * 메뉴를 표시할 때 사용합니다.
 * 키워드: Thick, Hamburger, 햄버거, 삼선 메뉴, Menu, Thick
 * 속성: Outlined
 */
const IconMenuThick = forwardRef<SVGSVGElement, Props>((props, ref) => {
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
        d="M19.999 16.9497C20.717 16.9497 21.2988 17.5316 21.2988 18.2495C21.2988 18.9674 20.7169 19.5493 19.999 19.5493H3.99902C3.28109 19.5493 2.69927 18.9674 2.69922 18.2495C2.69922 17.5315 3.28106 16.9497 3.99902 16.9497H19.999Z"
        fill="currentColor"
      />
      <path
        d="M19.999 10.6997C20.7169 10.6997 21.2987 11.2817 21.2988 11.9995C21.2988 12.7175 20.717 13.2993 19.999 13.2993H3.99902C3.28106 13.2993 2.69922 12.7175 2.69922 11.9995C2.69932 11.2816 3.28112 10.6997 3.99902 10.6997H19.999Z"
        fill="currentColor"
      />
      <path
        d="M19.999 4.44971C20.717 4.44974 21.2988 5.03156 21.2988 5.74951C21.2988 6.46746 20.717 7.04928 19.999 7.04932H3.99902C3.28105 7.04932 2.69922 6.46748 2.69922 5.74951C2.69922 5.03154 3.28105 4.44971 3.99902 4.44971H19.999Z"
        fill="currentColor"
      />
    </Box>
  );
});

export default IconMenuThick;
