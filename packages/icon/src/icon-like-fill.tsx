import { Box } from '@montage-ui/engine';
import { forwardRef } from 'react';

import type { SxProp } from '@montage-ui/engine';
import type { ComponentPropsWithoutRef } from 'react';

type Props = ComponentPropsWithoutRef<'svg'> & {
  sx?: SxProp;
};

/**
 * 내용을 추천할 때 사용합니다.
 * 키워드: Thumb, 엄지척, Thumbsup, Like, 좋아요, 따봉, 굿, Good
 * 속성: Solid
 */
const IconLikeFill = forwardRef<SVGSVGElement, Props>((props, ref) => {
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
        d="M7.05713 9.80029H7.07275L10.2104 3.68896C10.5854 2.94818 11.3234 2.6002 12.0112 2.6001C13.6301 2.6001 14.9436 3.91295 14.9438 5.53174V8.6001H18.7114C19.1903 8.5951 19.6652 8.6952 20.1021 8.89307C20.5431 9.09207 20.9355 9.38544 21.2505 9.75244C21.5654 10.1194 21.7953 10.5522 21.9253 11.0181C22.0523 11.481 22.0765 11.968 21.9985 12.4419L21.9995 12.4429L20.9995 18.644L20.9985 18.6499C20.8675 19.4268 20.4628 20.1322 19.8579 20.6362C19.2559 21.1372 18.4944 21.4059 17.7114 21.3999H7.05713V9.80029Z"
        fill="currentColor"
      />
      <path
        d="M3.80908 21.3999C3.30524 21.3998 2.82123 21.2001 2.46533 20.8442C2.10945 20.4883 1.90877 20.0043 1.90869 19.5005V11.7007C1.90869 11.1977 2.10933 10.7129 2.46533 10.3569C2.82123 10.0001 3.30526 9.80041 3.80908 9.80029H5.25635V21.3999H3.80908Z"
        fill="currentColor"
      />
    </Box>
  );
});

export default IconLikeFill;
