import { LogoWanted } from '@montage-ui/brand';
import {
  Box,
  Button,
  FlexBox,
  IconButton,
  Typography,
  containerStyle,
} from '@montage-ui/core';
import { IconListCategory, IconMenu, IconSearch } from '@montage-ui/icon';
import { forwardRef } from 'react';

import { useIsNavSticky } from './hooks';
import {
  asideWrapperStyle,
  dashboardButtonWrapperStyle,
  mainBarNavLogoStyle,
  mainBarNavStyle,
  mainBarStyle,
  mainNavLinkItemStyle,
  mainNavLinkStyle,
  mainNavStyle,
  menuButtonWrapperStyle,
  navBarBackgroundStyle,
  navBarPaddingStyle,
  navBarStyle,
  signUpContainerStyle,
  signUpDesktopStyle,
  signUpMobileStyle,
} from './style';

import type { DefaultComponentProps } from '@montage-ui/engine';

/**
 * A presentational top navigation bar: logo, main menu, and sign-up,
 * enterprise, search and menu buttons. It renders UI only and becomes sticky
 * on scroll.
 *
 * @remarks
 * - Use it for a demo, sandbox, story or visual preview that needs a
 *   realistic wanted.co.kr layout.
 * - Do not use it in production. It takes no behavior props (no `onClick`, no
 *   routing, no state). For product code, copy its structure and rebuild it
 *   with your own data, links and handlers on `@montage-ui/core` primitives.
 *
 * @example
 * ```tsx
 * import { NavBar } from '@montage-ui/dummy';
 *
 * <NavBar />
 * ```
 */
const NavBar = forwardRef<HTMLDivElement, DefaultComponentProps<{}, 'div'>>(
  (props, ref) => {
    const isSticky = useIsNavSticky();

    return (
      <>
        <Box
          ref={ref}
          data-is-sticky={isSticky}
          {...props}
          sx={[navBarStyle, props.sx]}
        >
          <Box sx={navBarBackgroundStyle} />

          <Box sx={[containerStyle(true), mainBarStyle]} role="presentation">
            <FlexBox as="nav" sx={mainBarNavStyle} alignItems="center">
              <Box sx={mainBarNavLogoStyle}>
                <LogoWanted />
              </Box>

              <FlexBox as="ul" sx={mainNavStyle} alignItems="stretch">
                <Box as="li" sx={mainNavLinkStyle}>
                  <Typography
                    variant="body2"
                    weight="bold"
                    color="semantic.foreground.neutral.primary"
                    sx={mainNavLinkItemStyle}
                  >
                    <span>
                      <IconListCategory data-role="category-icon" />
                      채용
                    </span>
                  </Typography>
                </Box>
                <Box as="li" sx={mainNavLinkStyle}>
                  <Typography
                    variant="body2"
                    weight="bold"
                    color="semantic.foreground.neutral.primary"
                    sx={mainNavLinkItemStyle}
                  >
                    <span>이력서</span>
                  </Typography>
                </Box>
                <Box as="li" sx={mainNavLinkStyle}>
                  <Typography
                    variant="body2"
                    weight="bold"
                    color="semantic.foreground.neutral.primary"
                    sx={mainNavLinkItemStyle}
                  >
                    <span>교육•이벤트</span>
                  </Typography>
                </Box>
                <Box as="li" sx={mainNavLinkStyle}>
                  <Typography
                    variant="body2"
                    weight="bold"
                    color="semantic.foreground.neutral.primary"
                    sx={mainNavLinkItemStyle}
                  >
                    <span>콘텐츠</span>
                  </Typography>
                </Box>
                <Box as="li" sx={mainNavLinkStyle}>
                  <Typography
                    variant="body2"
                    weight="bold"
                    color="semantic.foreground.neutral.primary"
                    sx={mainNavLinkItemStyle}
                  >
                    <span>소셜</span>
                  </Typography>
                </Box>
                <Box as="li" sx={mainNavLinkStyle}>
                  <Typography
                    variant="body2"
                    weight="bold"
                    color="semantic.foreground.neutral.primary"
                    sx={mainNavLinkItemStyle}
                  >
                    <span>프리랜서</span>
                  </Typography>
                </Box>
                <Box as="li" sx={mainNavLinkStyle}>
                  <Typography
                    variant="body2"
                    weight="bold"
                    color="semantic.foreground.neutral.primary"
                    sx={mainNavLinkItemStyle}
                  >
                    <span>더보기</span>
                  </Typography>
                </Box>
              </FlexBox>

              <Box as="aside" sx={asideWrapperStyle}>
                <FlexBox
                  as="ul"
                  alignItems="center"
                  sx={{ '& > li': { flexShrink: 0 } }}
                >
                  <li>
                    <IconButton
                      type="button"
                      interactionOverflow
                      size={24}
                      sx={{ margin: '0px 8px' }}
                      aria-label={'검색'}
                    >
                      <IconSearch />
                    </IconButton>
                  </li>
                  <Box as="li" sx={signUpContainerStyle}>
                    <Button
                      variant="outlined"
                      size="small"
                      color="primary"
                      type="button"
                      sx={signUpMobileStyle}
                    >
                      회원가입
                    </Button>
                    <Button
                      variant="outlined"
                      size="small"
                      color="primary"
                      type="button"
                      sx={signUpDesktopStyle}
                    >
                      회원가입/로그인
                    </Button>
                  </Box>
                  <Box as="li" sx={dashboardButtonWrapperStyle}>
                    <Button
                      type="button"
                      variant="outlined"
                      size="small"
                      color="assistive"
                    >
                      기업 서비스
                    </Button>
                  </Box>
                  <Box as="li" sx={menuButtonWrapperStyle}>
                    <IconButton
                      size={24}
                      type="button"
                      aria-label="더보기"
                      interactionOverflow
                    >
                      <IconMenu />
                    </IconButton>
                  </Box>
                </FlexBox>
              </Box>
            </FlexBox>
          </Box>
        </Box>

        <Box role="presentation" sx={navBarPaddingStyle} />
      </>
    );
  },
);

NavBar.displayName = 'NavBar';

export { NavBar };
