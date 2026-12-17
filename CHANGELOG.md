# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [4.5.1](https://github.com/wanteddev/montage-web/compare/v4.5.0...v4.5.1) (2026-12-17)

### Bug Fixes

- **core:** tab, segmented control 등에서 MutationObserver가 적용되고 있지 않음 ([#761](https://github.com/wanteddev/montage-web/issues/761)) ([641e163](https://github.com/wanteddev/montage-web/commit/641e16375c9c7f11c05ba50140708ed33f828f0e))

# [4.5.0](https://github.com/wanteddev/montage-web/compare/v4.5.0-alpha.2...v4.5.0) (2026-12-15)

### Features

- **cli:** search가 가이드 문서를 찾고 스킬은 프로젝트 블록을 따르도록 축소 ([#749](https://github.com/wanteddev/montage-web/issues/749)) ([6599787](https://github.com/wanteddev/montage-web/commit/65997870a3bfe127d6e64a2082e9e034de2b0bcd))
- **cli:** 규칙에 링크의 as 사용과 use client 기준을 추가 ([#754](https://github.com/wanteddev/montage-web/issues/754)) ([030ec49](https://github.com/wanteddev/montage-web/commit/030ec491638220fe22322f0ddf487c489eda6516))
- **cli:** 전역 설치를 지원하고 처음 실행할 때 init을 안내 ([#752](https://github.com/wanteddev/montage-web/issues/752)) ([1d3bae2](https://github.com/wanteddev/montage-web/commit/1d3bae26bbcd9f9ba1f06d3e76d078b669821e44))
- **cli:** 토큰 오류에 후보를 안내하고 색상 값으로 토큰을 찾음 ([#751](https://github.com/wanteddev/montage-web/issues/751)) ([c18d874](https://github.com/wanteddev/montage-web/commit/c18d874f07bd81ac148d9d97da18c8ae559a5061))
- **core,icon:** icon figma sync and new code connect publish ([#756](https://github.com/wanteddev/montage-web/issues/756)) ([929fa9a](https://github.com/wanteddev/montage-web/commit/929fa9aec6da4b278e15f063d954c674ef15acca))
- **core:** bottom navigation에 활성 아이콘과 스크롤 동작 옵션을 추가 ([#757](https://github.com/wanteddev/montage-web/issues/757)) ([b703f2e](https://github.com/wanteddev/montage-web/commit/b703f2ea7104e44d63c26ffd5613742db3418ef9))

# [4.5.0-alpha.2](https://github.com/wanteddev/montage-web/compare/v4.5.0-alpha.1...v4.5.0-alpha.2) (2026-12-08)

### Bug Fixes

- **cli:** init이 AGENTS.md, CLAUDE.md 모두 덮어씌우는 문제 ([#748](https://github.com/wanteddev/montage-web/issues/748)) ([15cb0ef](https://github.com/wanteddev/montage-web/commit/15cb0efbc3e04cac6ac5f5e704ded8ffbf482f3c))

# [4.5.0-alpha.1](https://github.com/wanteddev/montage-web/compare/v4.5.0-alpha.0...v4.5.0-alpha.1) (2026-12-07)

### Features

- **cli:** 실행 방법 감지와 아이콘·브랜드·더미·가이드 조회, doctor, montage 플러그인 추가 ([#746](https://github.com/wanteddev/montage-web/issues/746)) ([ccc4474](https://github.com/wanteddev/montage-web/commit/ccc4474555036f4cfe5b452cdb20efa8f38428ab))
- **cli:** 에이전트 검색용 컴포넌트별 키워드 추가 ([#747](https://github.com/wanteddev/montage-web/issues/747)) ([57e41e9](https://github.com/wanteddev/montage-web/commit/57e41e97343937e58e455c0090edb57a6e0f6b9e))

# [4.5.0-alpha.0](https://github.com/wanteddev/montage-web/compare/v4.4.0...v4.5.0-alpha.0) (2026-12-07)

### Features

- **cli:** montage cli 추가 및 패키지 내 매니페스트 가이드 추가 ([#745](https://github.com/wanteddev/montage-web/issues/745)) ([b8ca12e](https://github.com/wanteddev/montage-web/commit/b8ca12e3679e9f061a25057b1ccdd7c709c54276))
- **core:** 다음 셀 호버 시 구분선을 숨기는 hideDividerOnNextHover 옵션 추가 ([#742](https://github.com/wanteddev/montage-web/issues/742)) ([165de79](https://github.com/wanteddev/montage-web/commit/165de791aef4e53554d19f1115a87c22ad47daf8))

# [4.4.0](https://github.com/wanteddev/montage-web/compare/v4.3.2...v4.4.0) (2026-11-23)

### Features

- **core:** framed style 그림자 기본값 제거 및 선택/오류 테두리 링 방식으로 변경 ([#737](https://github.com/wanteddev/montage-web/issues/737)) ([266c180](https://github.com/wanteddev/montage-web/commit/266c180708364aed2b7e0d51874787d85c9d3593))

## [4.3.2](https://github.com/wanteddev/montage-web/compare/v4.3.1...v4.3.2) (2026-11-16)

### Bug Fixes

- **core:** 목록 스크롤에 scroll-margin을 반영하고 time picker 첫 화살표 키 포커스 수정 ([#736](https://github.com/wanteddev/montage-web/issues/736)) ([27df1b1](https://github.com/wanteddev/montage-web/commit/27df1b18b5e1d2a8d9b4ba08390c119f2a759abc))

## [4.3.1](https://github.com/wanteddev/montage-web/compare/v4.3.0...v4.3.1) (2026-11-10)

### Bug Fixes

- **core:** loading, card skeleton, list card 크기 prop 숫자 값 px 변환 누락 수정 ([#732](https://github.com/wanteddev/montage-web/issues/732)) ([cf13987](https://github.com/wanteddev/montage-web/commit/cf13987d20d9fb1d27a799f5d059f9d879b29459))
- **core:** 바텀시트 최대 높이를 CSS로 바꿨을 때 스냅 계산이 어긋나는 문제 수정 ([#731](https://github.com/wanteddev/montage-web/issues/731)) ([9e80635](https://github.com/wanteddev/montage-web/commit/9e8063531d694b4f71ff89c2bd0be211dadd0da9))

# [4.3.0](https://github.com/wanteddev/montage-web/compare/v4.2.0...v4.3.0) (2026-11-09)

### Bug Fixes

- **core:** submenu 트리거 토글과 defaultOpen 동작 수정 ([#728](https://github.com/wanteddev/montage-web/issues/728)) ([118d8e7](https://github.com/wanteddev/montage-web/commit/118d8e794947223a1794f55170eec27f87a8797a))
- **core:** 바텀시트 snap을 레이아웃에 맞는 값으로 정리 ([#719](https://github.com/wanteddev/montage-web/issues/719)) ([50adea1](https://github.com/wanteddev/montage-web/commit/50adea16c2ed9419014654fa575e9035b19fa3e5))
- **core:** 포인터로 연 menu에서 첫 화살표 키가 두 번째 항목으로 가는 문제 수정 ([#713](https://github.com/wanteddev/montage-web/issues/713)) ([a9976a2](https://github.com/wanteddev/montage-web/commit/a9976a2f08c7897a59bd260fc4904ebd7183e649))

### Features

- **core:** menu에 submenu 지원 추가 ([#714](https://github.com/wanteddev/montage-web/issues/714)) ([b12cd4b](https://github.com/wanteddev/montage-web/commit/b12cd4bf4a3000f5899d1f16efa67892dd802f9c))
- **core:** pagination page 버튼 interaction 좌우 여백을 6px로 변경 ([#715](https://github.com/wanteddev/montage-web/issues/715)) ([ff79fce](https://github.com/wanteddev/montage-web/commit/ff79fce2d2749a379ad626db8c44070b66f1da97))
- **core:** 바텀시트 largestUndimmedSnap에 full 추가 ([#718](https://github.com/wanteddev/montage-web/issues/718)) ([4f12e3a](https://github.com/wanteddev/montage-web/commit/4f12e3a98ae24248d35b82c702fdd9b3faa98af4))
- **core:** 바텀시트 snap props responsive 지원 및 forceMount aria-hidden 수정 ([#721](https://github.com/wanteddev/montage-web/issues/721)) ([fbc0247](https://github.com/wanteddev/montage-web/commit/fbc0247f01097336ff1bf7a1af481a5a664675fb))
- **core:** 콘텐츠 뱃지 accent 배경을 surface.accent 토큰으로 정리하고 accentBackgroundColor 추가 ([#725](https://github.com/wanteddev/montage-web/issues/725)) ([111b514](https://github.com/wanteddev/montage-web/commit/111b514e6ab9e663df11ed3caa7aefe88c2a9c15))
- **theme:** theme 토큰 타입을 실제 css 변수 값과 일치하도록 변경 ([#716](https://github.com/wanteddev/montage-web/issues/716)) ([675d062](https://github.com/wanteddev/montage-web/commit/675d062c849582d25445a7a7716630a66873469c))

# [4.2.0](https://github.com/wanteddev/montage-web/compare/v4.1.5...v4.2.0) (2026-11-03)

### Bug Fixes

- **core:** 고정 크기 요소가 flex 컨테이너에서 줄어들지 않도록 flex-shrink 지정 ([#700](https://github.com/wanteddev/montage-web/issues/700)) ([29eca39](https://github.com/wanteddev/montage-web/commit/29eca3954a14e6dd0e9d365c853972c62ab72564))
- **mcp:** oauth 승인 전 동의 화면 추가 및 Google 계정 검증 강화 ([#709](https://github.com/wanteddev/montage-web/issues/709)) ([ee7dc78](https://github.com/wanteddev/montage-web/commit/ee7dc7814b84abb7dc3fe05dc38629e6583acdaa))

### Features

- **core,icon:** icon figma sync and new code connect publish ([#708](https://github.com/wanteddev/montage-web/issues/708)) ([4560bdf](https://github.com/wanteddev/montage-web/commit/4560bdfa71f2acdabc3bacba90d19aef7c7d850a))
- **core:** form control message를 accessory만 있어도 렌더링 ([#707](https://github.com/wanteddev/montage-web/issues/707)) ([c658a93](https://github.com/wanteddev/montage-web/commit/c658a939ed174f0a28caac7b34f95f952e579f66))

## [4.1.5](https://github.com/wanteddev/montage-web/compare/v4.1.4...v4.1.5) (2026-10-27)

### Bug Fixes

- **core:** safari 27 미만에서 table row 인터랙션 레이어가 테이블 전체를 덮는 문제 수정 ([#694](https://github.com/wanteddev/montage-web/issues/694)) ([24999be](https://github.com/wanteddev/montage-web/commit/24999be287875e4c2c7e3b333533bbe45bfc1b48))

## [4.1.4](https://github.com/wanteddev/montage-web/compare/v4.1.3...v4.1.4) (2026-10-24)

### Bug Fixes

- **core:** autocomplete, popper의 useLayoutEffect를 useEnhancedEffect로 교체 ([#689](https://github.com/wanteddev/montage-web/issues/689)) ([0f33e59](https://github.com/wanteddev/montage-web/commit/0f33e59b37a0bb50db2dfe8ca44a73599af8534b))
- **core:** list cell 텍스트 너비를 max-width로 복구하고 time view 텍스트 가운데 정렬 ([#685](https://github.com/wanteddev/montage-web/issues/685)) ([5864f80](https://github.com/wanteddev/montage-web/commit/5864f80d2e711ab4d60d92de72188a380383cde2))
- **core:** popover 기본 max-height를 가용 높이로 제한 ([#687](https://github.com/wanteddev/montage-web/issues/687)) ([dbf7052](https://github.com/wanteddev/montage-web/commit/dbf70529545039ef83cea7f26b84cde460f2d912))
- **core:** text-area button 슬롯 사이즈를 Button 기준으로 변경 ([#683](https://github.com/wanteddev/montage-web/issues/683)) ([74ff618](https://github.com/wanteddev/montage-web/commit/74ff61804e648d36954d51d62cd228ab1dfd4fe5))

## [4.1.3](https://github.com/wanteddev/montage-web/compare/v4.1.2...v4.1.3) (2026-10-13)

### Bug Fixes

- **core:** modal bottom variant에서 action area 하단 여백 4px 추가 ([#681](https://github.com/wanteddev/montage-web/issues/681)) ([be19ec0](https://github.com/wanteddev/montage-web/commit/be19ec01e9665c16e115facb41d71afd27383a8c))

## [4.1.2](https://github.com/wanteddev/montage-web/compare/v4.1.1...v4.1.2) (2026-10-13)

### Bug Fixes

- **core:** modal popup variant에서 action area 하단 여백 4px 추가 ([#680](https://github.com/wanteddev/montage-web/issues/680)) ([1783dfb](https://github.com/wanteddev/montage-web/commit/1783dfb2bba7c74cc2c585bcec703484f2053f67))

## [4.1.1](https://github.com/wanteddev/montage-web/compare/v4.1.0...v4.1.1) (2026-10-13)

### Bug Fixes

- **core:** flex stretch 환경에서 button 높이가 늘어나는 문제 수정 ([#679](https://github.com/wanteddev/montage-web/issues/679)) ([910ba65](https://github.com/wanteddev/montage-web/commit/910ba65963acbed1c4b23c7925bf09129e4df640))

# [4.1.0](https://github.com/wanteddev/montage-web/compare/v4.0.3...v4.1.0) (2026-10-13)

### Bug Fixes

- **core:** form control와 함께 쓴 picker에서 reset 아이콘이 사라지지 않는 문제 수정 ([#675](https://github.com/wanteddev/montage-web/issues/675)) ([3f39861](https://github.com/wanteddev/montage-web/commit/3f39861ca50af4ab6a60876f9558a489486f0224))

### Features

- **core,icon:** icon figma sync and new code connect publish ([#677](https://github.com/wanteddev/montage-web/issues/677)) ([bacc51f](https://github.com/wanteddev/montage-web/commit/bacc51fd980b3735b02feff91652389c38cacfef))

## [4.0.3](https://github.com/wanteddev/montage-web/compare/v4.0.2...v4.0.3) (2026-10-12)

### Bug Fixes

- **core:** modal action area extra content 하단 간격 중복 제거 ([#674](https://github.com/wanteddev/montage-web/issues/674)) ([d7c5394](https://github.com/wanteddev/montage-web/commit/d7c539440769509d3678897cc405dc6ef5d19751))
- **core:** 오버레이가 닫힐 때 포커스가 열기 전 요소로 돌아가지 않는 문제 수정 ([#671](https://github.com/wanteddev/montage-web/issues/671)) ([c85ceb5](https://github.com/wanteddev/montage-web/commit/c85ceb57feed3faa86ed9d36c8b68bb39b8ef95e))
- **core:** 중첩 오버레이를 동시에 닫으면 body pointer-events가 남는 문제 수정 ([#672](https://github.com/wanteddev/montage-web/issues/672)) ([075a8fd](https://github.com/wanteddev/montage-web/commit/075a8fd6e5f0229597b7cd62fdf68f5a801fc68a))

## [4.0.2](https://github.com/wanteddev/montage-web/compare/v4.0.1...v4.0.2) (2026-10-10)

### Bug Fixes

- **core,codemod:** v4 마이그레이션 피드백 반영 (JSX 텍스트 소실·form control 반응형 누수) ([#668](https://github.com/wanteddev/montage-web/issues/668)) ([9a0dbfc](https://github.com/wanteddev/montage-web/commit/9a0dbfc02b8c59353c9504106d386dff4102ab25))

## [4.0.1](https://github.com/wanteddev/montage-web/compare/v4.0.0...v4.0.1) (2026-10-08)

### Bug Fixes

- **core:** css exports의 types 조건을 default 앞으로 이동 ([#667](https://github.com/wanteddev/montage-web/issues/667)) ([2f1b463](https://github.com/wanteddev/montage-web/commit/2f1b4633a0b98bac069ca30432e7aa963028c454))

# [4.0.0](https://github.com/wanteddev/montage-web/compare/v3.12.2...v4.0.0) (2026-10-08)

### Bug Fixes

- **core:** 4.0.0 기능 수정 및 마이그레이션 가이드 보강 ([#663](https://github.com/wanteddev/montage-web/issues/663)) ([92f20bc](https://github.com/wanteddev/montage-web/commit/92f20bc6468b186b071c83a31ec361c529837b95))
- **core:** push badge 한 글자 고정 너비를 letter-spacing 보정으로 대체 ([#624](https://github.com/wanteddev/montage-web/issues/624)) ([7d25bca](https://github.com/wanteddev/montage-web/commit/7d25bcaee81b90834085503f7530e861b7df54df))
- **core:** 다른 스코프에 남은 같은 이름의 theme cookie가 토글을 되돌리는 문제 수정 ([#642](https://github.com/wanteddev/montage-web/issues/642)) ([1ed2aac](https://github.com/wanteddev/montage-web/commit/1ed2aacfd4c101d11cabad5b149159f4c39fc9c6))
- **core:** 오버레이 포커스 이동 시 확대 상태에서 화면이 튀는 현상 수정 ([#635](https://github.com/wanteddev/montage-web/issues/635)) ([a0c8b17](https://github.com/wanteddev/montage-web/commit/a0c8b1700e36bf8fed26e5dc1700b5c0b554b9c0))
- **core:** 텍스트 슬롯 한글 줄바꿈 규칙 누락 보완 ([#631](https://github.com/wanteddev/montage-web/issues/631)) ([669b358](https://github.com/wanteddev/montage-web/commit/669b358279b884896460006220ced435058ccfa9))
- **theme,core:** text field 디자인 QA 반영 및 negative line 토큰 수정 ([#586](https://github.com/wanteddev/montage-web/issues/586)) ([03c9cc0](https://github.com/wanteddev/montage-web/commit/03c9cc0bacff3ef3944212456c67a28db0ef1b33))

### Features

- **codemod:** 패키지명 변경 마이그레이션 추가 ([#522](https://github.com/wanteddev/montage-web/issues/522)) ([239aeaa](https://github.com/wanteddev/montage-web/commit/239aeaa375366fa3aca0faece058890536e54db5))
- **core,eslint-plugin:** chip 디자인 개편 ([#609](https://github.com/wanteddev/montage-web/issues/609)) ([94f3329](https://github.com/wanteddev/montage-web/commit/94f3329bcd1964d8fbf4929be0c4550a5039beaf))
- **core:** action area 4.0.0 스펙 반영 및 caption icon/background color API 추가 ([#634](https://github.com/wanteddev/montage-web/issues/634)) ([11fab8f](https://github.com/wanteddev/montage-web/commit/11fab8ffa338b8439d80aaa91064dbd7a6615652))
- **core:** add button xsmall size, negative color ([#554](https://github.com/wanteddev/montage-web/issues/554)) ([b500702](https://github.com/wanteddev/montage-web/commit/b5007022cb6e2dce972fa24cf078c6cb96c27f9c))
- **core:** avatar group 최대 5개 제한 및 AvatarGroupContent 추가 ([#616](https://github.com/wanteddev/montage-web/issues/616)) ([b5b5fa8](https://github.com/wanteddev/montage-web/commit/b5b5fa8f770a6b314e7f613ebd59e8561584a6eb))
- **core:** avatar placeholder 면을 아이콘 실루엣만큼 뚫린 구조로 변경 ([#654](https://github.com/wanteddev/montage-web/issues/654)) ([65b812f](https://github.com/wanteddev/montage-web/commit/65b812fa0a4eeb054467d73ce23683de23b00955))
- **core:** avatar 디자인 업데이트 및 접근성 개선 ([#615](https://github.com/wanteddev/montage-web/issues/615)) ([03e371e](https://github.com/wanteddev/montage-web/commit/03e371e4a101eb50f75698cca09688ff45b5375b))
- **core:** bottom sheet flexible/fill resize 추가 및 snap point 개선 ([#568](https://github.com/wanteddev/montage-web/issues/568)) ([c65b3ce](https://github.com/wanteddev/montage-web/commit/c65b3ce38f6060c56b4596f53229f027bf777520))
- **core:** button radius, dimension, spacing 토큰 적용 ([#571](https://github.com/wanteddev/montage-web/issues/571)) ([f48ab87](https://github.com/wanteddev/montage-web/commit/f48ab87bf61d2da4e5dbe28a311fa3f32a9af96e))
- **core:** button radius, fallback, height 정책 업데이트 ([#570](https://github.com/wanteddev/montage-web/issues/570)) ([4d7866d](https://github.com/wanteddev/montage-web/commit/4d7866d4206b0eaa377d3086103b2e62f58818cd))
- **core:** filter button 디자인 업데이트 ([#610](https://github.com/wanteddev/montage-web/issues/610)) ([2eba49b](https://github.com/wanteddev/montage-web/commit/2eba49b2321b59a7d15efbe0f94afd73ecf7a691))
- **core:** form control group 추가 및 label 1줄 제한 ([#604](https://github.com/wanteddev/montage-web/issues/604)) ([e9ea484](https://github.com/wanteddev/montage-web/commit/e9ea484c0ec5edc75eee2de00069249aa5bfea2f))
- **core:** form control message accessory 추가 및 스타일 수정 ([#601](https://github.com/wanteddev/montage-web/issues/601)) ([59f01d3](https://github.com/wanteddev/montage-web/commit/59f01d3d5d61ac1ac2e09f026961ee42f9be3fe8))
- **core:** icon button interactionOverflow 속성 및 적용 컴포넌트 반영 ([#648](https://github.com/wanteddev/montage-web/issues/648)) ([952d695](https://github.com/wanteddev/montage-web/commit/952d695bb7d26036dc0bdcafe5374f233ea4efdd))
- **core:** icon button useLegacyInteractionLayer 하위 호환성 대응 ([#640](https://github.com/wanteddev/montage-web/issues/640)) ([a6e3e40](https://github.com/wanteddev/montage-web/commit/a6e3e4007f18d0edd31da8f7259518ccbd0b9e64))
- **core:** icon button 토큰 적용 및 사이즈, 컨테이너 레이아웃 변경 ([#572](https://github.com/wanteddev/montage-web/issues/572)) ([d0be110](https://github.com/wanteddev/montage-web/commit/d0be1105c30021b05c6437274f4375af4e61b3fd))
- **core:** popper collisionPadding 추가 및 오버레이 뷰포트 대응 ([#632](https://github.com/wanteddev/montage-web/issues/632)) ([c4f3e4e](https://github.com/wanteddev/montage-web/commit/c4f3e4e5e4d475f4c6ac10607dadb5948dd59109))
- **core:** text button 토큰 적용 및 사이즈, 타이포그래피 변경 ([#578](https://github.com/wanteddev/montage-web/issues/578)) ([902faef](https://github.com/wanteddev/montage-web/commit/902faef89d824b8aa0f5c739700f7a9f827b4022))
- **core:** with-interaction 모바일 tap highlight 제거 ([#625](https://github.com/wanteddev/montage-web/issues/625)) ([301c996](https://github.com/wanteddev/montage-web/commit/301c996fa0ff9d2193010aaa3cbaa66a30e48e3d))
- **dummy:** footer · nav-bar icon button interactionOverflow 적용 ([#650](https://github.com/wanteddev/montage-web/issues/650)) ([e2b46e2](https://github.com/wanteddev/montage-web/commit/e2b46e23061efa9cb70b3f85f03799aa5e3b77f6))
- npm registry로 이전 및 패키지명 변경 ([#519](https://github.com/wanteddev/montage-web/issues/519)) ([cde648e](https://github.com/wanteddev/montage-web/commit/cde648e380282d9a9de8c5fb83e72d79f1e72ebd))
- **theme:** primitive·dimension에 36 토큰 추가 ([#569](https://github.com/wanteddev/montage-web/issues/569)) ([e7921d2](https://github.com/wanteddev/montage-web/commit/e7921d2e29d677a0695d60680260096a7fc010fc))
- **theme:** radius 토큰 28 · 32 추가 ([#647](https://github.com/wanteddev/montage-web/issues/647)) ([68b801b](https://github.com/wanteddev/montage-web/commit/68b801b3951eeefb5cd2ddf08fb412428d479f3c))
- **theme:** radius, primitive, dimension 토큰 도입 ([#561](https://github.com/wanteddev/montage-web/issues/561)) ([0cc7ece](https://github.com/wanteddev/montage-web/commit/0cc7eced212ac5f9fc4c7ed0d96d6663ebc3d139))
- **theme:** semantic 토큰에 primary/negative interaction·line·fill 추가 ([#584](https://github.com/wanteddev/montage-web/issues/584)) ([b51ab82](https://github.com/wanteddev/montage-web/commit/b51ab8217a10618f447778dc7e2342a610ba0441))
- typography 토큰을 css variable로 전환 ([#611](https://github.com/wanteddev/montage-web/issues/611)) ([8f3d4a9](https://github.com/wanteddev/montage-web/commit/8f3d4a91884dcd00b8a77ba551a1594a59455147))
- **wds:** bottom sheet handle 활성화 된 경우 기본적으로 바로 닫히도록 변경 ([#502](https://github.com/wanteddev/montage-web/issues/502)) ([8547c69](https://github.com/wanteddev/montage-web/commit/8547c6952007b3e14309da83ad2888de15f72ad6))

## [3.12.2](https://github.com/wanteddev/montage-web/compare/v3.12.1...v3.12.2) (2026-09-15)

### Bug Fixes

- **wds:** slider onValueChangeComplete 간헐적으로 호출되지 않음 ([#641](https://github.com/wanteddev/montage-web/issues/641)) ([bf26260](https://github.com/wanteddev/montage-web/commit/bf262605009ee8d031bf6b8080ac6fa8f6186203))

## [3.12.1](https://github.com/wanteddev/montage-web/compare/v3.12.0...v3.12.1) (2026-09-10)

### Bug Fixes

- **wds:** slider 터치 드래그 불가 및 드래그 고착 수정 ([#639](https://github.com/wanteddev/montage-web/issues/639)) ([38cc56c](https://github.com/wanteddev/montage-web/commit/38cc56cf25a66fb41a23a74aba094343589383f0))

# [3.12.0](https://github.com/wanteddev/montage-web/compare/v3.11.1...v3.12.0) (2026-08-11)

### Features

- **wds,wds-icon:** icon figma sync and new code connect publish ([#623](https://github.com/wanteddev/montage-web/issues/623)) ([db96ea1](https://github.com/wanteddev/montage-web/commit/db96ea124c66492549a897215d7253c025181501))

## [3.11.1](https://github.com/wanteddev/montage-web/compare/v3.11.0...v3.11.1) (2026-07-28)

### Bug Fixes

- **wds:** slider thumb이 겹칠 때 조작과 완료 콜백이 끊기는 문제 수정 ([#613](https://github.com/wanteddev/montage-web/issues/613)) ([da0348e](https://github.com/wanteddev/montage-web/commit/da0348e1cb31eba66281e50329c589890eeb9d88))

# [3.11.0](https://github.com/wanteddev/montage-web/compare/v3.10.0...v3.11.0) (2026-07-06)

### Features

- **theme:** semantic 토큰에 status background·line, primary line 추가 ([#600](https://github.com/wanteddev/montage-web/issues/600)) ([679f4af](https://github.com/wanteddev/montage-web/commit/679f4afc147f387ff019edd71105d7b30202a39e))

# [3.10.0](https://github.com/wanteddev/montage-web/compare/v3.9.1...v3.10.0) (2026-06-22)

### Features

- **wds,wds-icon:** icon figma sync and new code connect publish ([#596](https://github.com/wanteddev/montage-web/issues/596)) ([0ce1c7f](https://github.com/wanteddev/montage-web/commit/0ce1c7f6001b53559c9865d725ed4e02e1c588bc))

## [3.9.1](https://github.com/wanteddev/montage-web/compare/v3.9.0...v3.9.1) (2026-06-17)

### Bug Fixes

- **wds-icon:** 특정 아이콘 채우기가 black 고정으로 들어있는 이슈 ([#595](https://github.com/wanteddev/montage-web/issues/595)) ([9b6cb8b](https://github.com/wanteddev/montage-web/commit/9b6cb8bcfc0f2abd81d30eabc8f1b649da15e4f0))

# [3.9.0](https://github.com/wanteddev/montage-web/compare/v3.8.1...v3.9.0) (2026-06-10)

### Bug Fixes

- **wds:** pagination dots 마지막 페이지에서 첫 dot 간격 오류 수정 ([#588](https://github.com/wanteddev/montage-web/issues/588)) ([dd0f3ee](https://github.com/wanteddev/montage-web/commit/dd0f3ee232d9096d325519b665c5697090b2ec57))

### Features

- **wds,wds-icon:** icon figma sync and new code connect publish ([#582](https://github.com/wanteddev/montage-web/issues/582)) ([1a11b85](https://github.com/wanteddev/montage-web/commit/1a11b850a4c9b17e7d1afbc60cbd440596e9defe))

## [3.8.1](https://github.com/wanteddev/montage-web/compare/v3.8.0...v3.8.1) (2026-06-02)

### Bug Fixes

- **wds:** pagination dot totalPages가 maxDotCount 이하일 때 scale 1 고정 ([#579](https://github.com/wanteddev/montage-web/issues/579)) ([0579b2e](https://github.com/wanteddev/montage-web/commit/0579b2e74abea759a73d738b3ebce3f7a13f7222))
- **wds:** section header navigation 라인 색상 토큰 수정 ([#580](https://github.com/wanteddev/montage-web/issues/580)) ([50449b0](https://github.com/wanteddev/montage-web/commit/50449b092040c72fdd163c26005c96d63f9eb906))

# [3.8.0](https://github.com/wanteddev/montage-web/compare/v3.7.0...v3.8.0) (2026-05-28)

### Bug Fixes

- **ci:** docs-sync에서 변경사항 없을 때 빈 브랜치/실패 방지 ([#565](https://github.com/wanteddev/montage-web/issues/565)) ([ed2d2a1](https://github.com/wanteddev/montage-web/commit/ed2d2a1303ef36ba7efcc92e2742fd34f20dc5a0))

### Features

- **wds,wds-icon:** icon figma sync and new code connect publish ([#575](https://github.com/wanteddev/montage-web/issues/575)) ([41f4954](https://github.com/wanteddev/montage-web/commit/41f495463006ef1de8e569e4a5c942309ea15a75))

# [3.7.0](https://github.com/wanteddev/montage-web/compare/v3.6.0...v3.7.0) (2026-05-21)

### Bug Fixes

- **ci:** figma-icon-sync 아이콘 description을 components에서 조회 ([#562](https://github.com/wanteddev/montage-web/issues/562)) ([b75965f](https://github.com/wanteddev/montage-web/commit/b75965f394ab202b878cfd7385201c36952bd3a1))

### Features

- **wds,wds-icon:** icon figma sync and new code connect publish ([#563](https://github.com/wanteddev/montage-web/issues/563)) ([5799cd4](https://github.com/wanteddev/montage-web/commit/5799cd45316293c30285b1d1a04128760f8aad20))

# [3.6.0](https://github.com/wanteddev/montage-web/compare/v3.5.1...v3.6.0) (2026-04-30)

### Features

- add wds-dummy/wds-brand packages and wire them into MCP ([#544](https://github.com/wanteddev/montage-web/issues/544)) ([45dfa1a](https://github.com/wanteddev/montage-web/commit/45dfa1ad2424d362124750fb5d4a8f64986d0980))
- **wds-mcp:** WRP-538 /track 엔드포인트 추가 및 사용 텔레메트리 통합 ([#547](https://github.com/wanteddev/montage-web/issues/547)) ([0fc2ade](https://github.com/wanteddev/montage-web/commit/0fc2ade879c6a3534308a520befde07848ff70fa))
- **wds:** content badge 스타일 수정 및 데모 텍스트 변경 ([#531](https://github.com/wanteddev/montage-web/issues/531)) ([d1feb21](https://github.com/wanteddev/montage-web/commit/d1feb219b0a8b96a18c3e593a8c779cbc6317ce0))

## [3.5.1](https://github.com/wanteddev/montage-web/compare/v3.5.0...v3.5.1) (2026-04-27)

### Bug Fixes

- **wds:** pagination dot color가 white일 때 숨김 처리된 dot이 보이는 버그 수정 ([#542](https://github.com/wanteddev/montage-web/issues/542)) ([ff47549](https://github.com/wanteddev/montage-web/commit/ff47549cec2fc756a1023813d9a6b4f49c4a6eb7))

### Features

- **wds:** tab/category 스크롤바 숨김 및 top-navigation data-background 추가 ([#541](https://github.com/wanteddev/montage-web/issues/541)) ([ede667f](https://github.com/wanteddev/montage-web/commit/ede667f1c9e7598ea557a6f049d5135f1f6c158d))

# [3.5.0](https://github.com/wanteddev/montage-web/compare/v3.4.7...v3.5.0) (2026-04-17)

### Bug Fixes

- **wds-mcp:** card-list 컴포넌트 문서 경로 매핑 수정 ([c811a95](https://github.com/wanteddev/montage-web/commit/c811a952a566b83264efc092a8c3e8e1fdaa6f63))
- **wds:** date range calendar의 month, year view 디자인 오류 수정 ([b8ef1de](https://github.com/wanteddev/montage-web/commit/b8ef1deb405d4351fe40b2fecfb0ab8209f89bda))

### Features

- **wds:** date range calendar, date range picker 컴포넌트 추가 ([#524](https://github.com/wanteddev/montage-web/issues/524)) ([d6e54e9](https://github.com/wanteddev/montage-web/commit/d6e54e913fd9b5157e22abb3df87b22896ae2d98))

## [3.4.7](https://github.com/wanteddev/montage-web/compare/v3.4.6...v3.4.7) (2026-04-14)

### Bug Fixes

- **wds-mcp:** oauth 클라이언트 등록 정보를 Firestore에 저장 ([#538](https://github.com/wanteddev/montage-web/issues/538)) ([2cd8173](https://github.com/wanteddev/montage-web/commit/2cd817397f45e83be4843a38482ee76d4eece259))

## [3.4.6](https://github.com/wanteddev/montage-web/compare/v3.4.5...v3.4.6) (2026-04-10)

### Bug Fixes

- **wds-mcp:** 컴포넌트 그룹핑 로직 및 JSON 빌드 오류 수정 ([#536](https://github.com/wanteddev/montage-web/issues/536)) ([9e2066c](https://github.com/wanteddev/montage-web/commit/9e2066c85fb641490d63eeb206f79fd6e7a8f04b))

## [3.4.5](https://github.com/wanteddev/montage-web/compare/v3.4.4...v3.4.5) (2026-04-09)

### Bug Fixes

- **wds:** next-themes hydration 이슈로 인한 scriptProps 설정 ([#535](https://github.com/wanteddev/montage-web/issues/535)) ([fd4cdb6](https://github.com/wanteddev/montage-web/commit/fd4cdb6ae27d0077c6076b32ec684f240a0946d3))

## [3.4.4](https://github.com/wanteddev/montage-web/compare/v3.4.3...v3.4.4) (2026-04-08)

### Bug Fixes

- **docs:** 아이콘 문서 페이지 아이콘 색상 지정 ([#534](https://github.com/wanteddev/montage-web/issues/534)) ([4bd51c0](https://github.com/wanteddev/montage-web/commit/4bd51c0f653d5dbae083b21ae1819d97e542a7ec))
- **wds:** containerStyle xl breakpoint 스타일 수정 ([#532](https://github.com/wanteddev/montage-web/issues/532)) ([fa0284d](https://github.com/wanteddev/montage-web/commit/fa0284dbe2a0dd32ce8d912d7d5b0f72cbaaa8ac))
- **wds:** fallback-view title 색상이 상속되지 않도록 수정 ([#533](https://github.com/wanteddev/montage-web/issues/533)) ([b6b41a9](https://github.com/wanteddev/montage-web/commit/b6b41a9593a3f1936e8e6f678dd47ee33a58a114))

## [3.4.3](https://github.com/wanteddev/montage-web/compare/v3.4.2...v3.4.3) (2026-03-25)

### Bug Fixes

- **wds:** 모바일에서 토스트가 닫히지 않는 문제 수정 ([#528](https://github.com/wanteddev/montage-web/issues/528)) ([2333887](https://github.com/wanteddev/montage-web/commit/23338877f3d0ac22c2ca0ba6ba6adcf2b4ec3f1c))

## [3.4.2](https://github.com/wanteddev/montage-web/compare/v3.4.1...v3.4.2) (2026-03-25)

### Features

- **wds-mcp:** refresh token 지원 및 Firestore 영속 저장 ([#526](https://github.com/wanteddev/montage-web/issues/526)) ([c73a2bb](https://github.com/wanteddev/montage-web/commit/c73a2bbbe2ee6f98a6731bd0d6134e3b35d3804f))
- **wds,wds-icon:** icon figma sync and new code connect publish ([#527](https://github.com/wanteddev/montage-web/issues/527)) ([0b7afa5](https://github.com/wanteddev/montage-web/commit/0b7afa5d648725158447f37fa5ec3ac4425924f2))

## [3.4.1](https://github.com/wanteddev/montage-web/compare/v3.4.0...v3.4.1) (2026-03-18)

### Bug Fixes

- **wds:** date picker, time picker의 invalid/reset 아이콘 표시 오류 수정 ([#523](https://github.com/wanteddev/montage-web/issues/523)) ([0a5fb47](https://github.com/wanteddev/montage-web/commit/0a5fb471c36efcfc9398eeeb432a53fe16401cfa))

# [3.4.0](https://github.com/wanteddev/montage-web/compare/v3.3.1...v3.4.0) (2026-03-12)

### Features

- **wds,wds-icon:** icon figma sync and new code connect publish ([#521](https://github.com/wanteddev/montage-web/issues/521)) ([e611c08](https://github.com/wanteddev/montage-web/commit/e611c08486f37f66e52ef1df15868e024fb3ba8c))

## [3.3.1](https://github.com/wanteddev/montage-web/compare/v3.3.0...v3.3.1) (2026-03-11)

### Bug Fixes

- **wds:** bottom sheet handle 색상이 배경과 다름 ([#518](https://github.com/wanteddev/montage-web/issues/518)) ([75d18af](https://github.com/wanteddev/montage-web/commit/75d18aff9cb91034a17c00e96d6862521fec1a2c))

### Features

- **wds-mcp:** oauth 인증 추가 ([#517](https://github.com/wanteddev/montage-web/issues/517)) ([3a3718f](https://github.com/wanteddev/montage-web/commit/3a3718ff562f84d2d0610c060ea3fdf5b963cfbf))

# [3.3.0](https://github.com/wanteddev/montage-web/compare/v3.2.1...v3.3.0) (2026-03-03)

### Features

- wds -> montage-web 저장소 이름 변경 대응 ([#505](https://github.com/wanteddev/montage-web/issues/505)) ([8fd2c1d](https://github.com/wanteddev/montage-web/commit/8fd2c1d45dec14d59d530e0bdea99a415ca08a3f))
- **wds-mcp,ci:** versioned docs 배포 지원 ([#504](https://github.com/wanteddev/montage-web/issues/504)) ([80f5370](https://github.com/wanteddev/montage-web/commit/80f53708ab42ae59b71c754284ba5fd4858aac06))
- **wds:** avatar 커스텀 사이즈 border-radius 계산 로직 개선 ([#506](https://github.com/wanteddev/montage-web/issues/506)) ([1640b8b](https://github.com/wanteddev/montage-web/commit/1640b8ba0f72deb56809188cbd41b0b051bf3cbe))
- **wds:** modal navigation의 background 옵션 자동으로 설정하도록 변경 ([#501](https://github.com/wanteddev/montage-web/issues/501)) ([59374c1](https://github.com/wanteddev/montage-web/commit/59374c164d40d77a1efcbeec16dd60a339fce1c4))

## [3.2.1](https://github.com/wanteddev/wds/compare/v3.2.0...v3.2.1) (2026-02-06)

### Bug Fixes

- **wds-mcp:** get component 로직 수정 및 pretendard 폰트 가이드 추가 ([#500](https://github.com/wanteddev/wds/issues/500)) ([b546213](https://github.com/wanteddev/wds/commit/b546213ac022f1a33b3153ee57f2708610a65600))
- **wds:** next.js 16부터 as={Link} 사용시 타입 오류 나는 현상 ([#503](https://github.com/wanteddev/wds/issues/503)) ([bd54d39](https://github.com/wanteddev/wds/commit/bd54d39492ac85da28a3b375c8c82b40dcc348f2))

### Features

- **wds-mcp:** mcp server 패키지 추가 ([#495](https://github.com/wanteddev/wds/issues/495)) ([86984bd](https://github.com/wanteddev/wds/commit/86984bdcab3166fa92fc479c3ea4af6385e3bbd4))

# [3.2.0](https://github.com/wanteddev/wds/compare/v3.1.1...v3.2.0) (2026-01-26)

### Features

- react 최신 버전 반영 ([#496](https://github.com/wanteddev/wds/issues/496)) ([4f01578](https://github.com/wanteddev/wds/commit/4f01578fa60abaa1764231781d97ec819ff9f2d4))
- **wds,wds-icon:** icon figma sync and new code connect publish ([#498](https://github.com/wanteddev/wds/issues/498)) ([602ca2c](https://github.com/wanteddev/wds/commit/602ca2cb8e5097d9c77dca0cc205e76eb0e29b0d))
- **wds:** llm에 사용할 props 설명 주석 추가 ([#494](https://github.com/wanteddev/wds/issues/494)) ([259833f](https://github.com/wanteddev/wds/commit/259833f71416473643f00a685401c32737916ebf))

## [3.1.1](https://github.com/wanteddev/wds/compare/v3.1.0...v3.1.1) (2025-12-09)

### Bug Fixes

- **wds:** animation presence 필터 옵션 추가 및 모달이 닫히지 않는 현상 ([#493](https://github.com/wanteddev/wds/issues/493)) ([ecd6f37](https://github.com/wanteddev/wds/commit/ecd6f37d151b8839545185ca50db8eecb2e78d1c))
- **wds:** 불필요한 중첩 타입 수정 ([5bebbae](https://github.com/wanteddev/wds/commit/5bebbaef5f4bc6d3ea1344a6eb996eed0f25c44a))

# [3.1.0](https://github.com/wanteddev/wds/compare/v3.0.2...v3.1.0) (2025-12-04)

### Bug Fixes

- react CVE patch 버전 반영 ([#490](https://github.com/wanteddev/wds/issues/490)) ([a3ff8d9](https://github.com/wanteddev/wds/commit/a3ff8d937eebeb3ee806c4a4622b497c63665347))

### Features

- **wds:** snackbar 컴포넌트에 closeButton 추가 ([#481](https://github.com/wanteddev/wds/issues/481)) ([4daadc6](https://github.com/wanteddev/wds/commit/4daadc67af6fe5d7824f53a201f167f5e4b5f263))

## [3.0.3](https://github.com/wanteddev/wds/compare/v3.0.2...v3.0.3) (2025-12-04)

### Bug Fixes

- react CVE patch 버전 반영 ([9ee316c](https://github.com/wanteddev/wds/commit/9ee316c79a09d95648465cd6dc7cdc4f71710073))

## [3.0.2](https://github.com/wanteddev/wds/compare/v3.0.1...v3.0.2) (2025-12-01)

### Bug Fixes

- **wds:** text field 높이를 커스텀한 경우 가운데 정렬이 되지 않음 ([#488](https://github.com/wanteddev/wds/issues/488)) ([62fad8d](https://github.com/wanteddev/wds/commit/62fad8df212901094f0635232385291c0d1af23e))

## [3.0.1](https://github.com/wanteddev/wds/compare/v3.0.0...v3.0.1) (2025-11-28)

### Bug Fixes

- **wds:** chip 색상을 커스텀한 경우 active 색상이 변경되지 않음 ([#486](https://github.com/wanteddev/wds/issues/486)) ([4b1682f](https://github.com/wanteddev/wds/commit/4b1682fa2e29ae4252227a608118b0e14c7bd1c0))
- **wds:** snackbar action 텍스트 크기가 일치하지 않음 ([#485](https://github.com/wanteddev/wds/issues/485)) ([8fd4d05](https://github.com/wanteddev/wds/commit/8fd4d05de6293546b4102099dfe3428df788338d))
- **wds:** 다크모드에서 text field positive 아이콘 배경색 이슈 ([#487](https://github.com/wanteddev/wds/issues/487)) ([341a2ab](https://github.com/wanteddev/wds/commit/341a2ab9f2f3565bf0c94eb5d216de58298dcc1e))

### Features

- **wds:** update figma code connect scripts ([#477](https://github.com/wanteddev/wds/issues/477)) ([26654b6](https://github.com/wanteddev/wds/commit/26654b63d5bb7ec6552c6464a4710fd09d9d4d2d))

# [3.0.0](https://github.com/wanteddev/wds/compare/v3.0.0-alpha.4...v3.0.0) (2025-11-14)

### Bug Fixes

- **eslint-plugin-wds:** fixed build errors ([7de653f](https://github.com/wanteddev/wds/commit/7de653f8197bc63066c2d7e6b048e42b71d64819))
- **wds:** fixed date picker, time picker types ([cbaeda4](https://github.com/wanteddev/wds/commit/cbaeda44861a875ed939b8848d9f6b997a29d799))
- **wds:** fixed size snackbar, toast in mobile ([783417c](https://github.com/wanteddev/wds/commit/783417c91bc4710cde1453219e269a2d5f83e22f))
- **wds:** image base abort error did not catched ([c8c75da](https://github.com/wanteddev/wds/commit/c8c75dab31d85272c760275d61114f9c175ac39d))
- **wds:** popover margin, gap change ([5737147](https://github.com/wanteddev/wds/commit/57371471f7e49445f88832365578b30c7bb7b40e))

### Features

- **wds:** add aria label in thumbnail figure tag ([b64c109](https://github.com/wanteddev/wds/commit/b64c109994c7bc2cc34551d02be0797e6ba09582))

# [3.0.0-alpha.4](https://github.com/wanteddev/wds/compare/v3.0.0-alpha.3...v3.0.0-alpha.4) (2025-11-12)

### Bug Fixes

- **wds,wds-codemod:** fixed type error image base, add shadow migration ([6ff9c64](https://github.com/wanteddev/wds/commit/6ff9c6477dddf1121186af5e54ed3691c367026c))

# [3.0.0-alpha.3](https://github.com/wanteddev/wds/compare/v3.0.0-alpha.2...v3.0.0-alpha.3) (2025-11-12)

### Bug Fixes

- revert catalog ([7ff4e84](https://github.com/wanteddev/wds/commit/7ff4e84737f21cc08f9947e0a47fd01084e9db41))
- **wds-codemod:** content props migration select, select-multiple ([3e73a90](https://github.com/wanteddev/wds/commit/3e73a90f3698ea181cb9cc760e5f6d02ff625f2e))

# [3.0.0-alpha.2](https://github.com/wanteddev/wds/compare/v3.0.0-alpha.1...v3.0.0-alpha.2) (2025-11-12)

### Features

- **wds:** chip-action to chip, chip-filter to filter-button ([#476](https://github.com/wanteddev/wds/issues/476)) ([9bbfe16](https://github.com/wanteddev/wds/commit/9bbfe16318a4e716fda85e78ff3bb0f057cde4de))

# [3.0.0-alpha.1](https://github.com/wanteddev/wds/compare/v2.6.0...v3.0.0-alpha.1) (2025-11-12)

### Bug Fixes

- **wds,wds-codemod:** migration position in menu, select, autocomplete ([#460](https://github.com/wanteddev/wds/issues/460)) ([43b5525](https://github.com/wanteddev/wds/commit/43b5525f421744bd12a9be1947f925c45677b694))
- **wds:** add handle for thumbnail width is undefined ([0ee8088](https://github.com/wanteddev/wds/commit/0ee8088c4dbced4bf7b14da309fdaa9755644181))
- **wds:** avatar border radius is not match design ([#453](https://github.com/wanteddev/wds/issues/453)) ([5fe21e7](https://github.com/wanteddev/wds/commit/5fe21e7eeb137486f2c09dce989669101d09c4e1))
- **wds:** category panel supports sx prop ([738ad98](https://github.com/wanteddev/wds/commit/738ad98cf6832ae34ad0a47fc1b141f4e5805d1e))
- **wds:** fix focus ring on radio, checkbox when tight is true ([66fb237](https://github.com/wanteddev/wds/commit/66fb2374a79a4d96781c1f587bd1e77bbb9d2d7e))
- **wds:** fixed align to center tooltip close button ([#435](https://github.com/wanteddev/wds/issues/435)) ([b51397d](https://github.com/wanteddev/wds/commit/b51397d710d51adb4846566187337b52539b7bab))
- **wds:** fixed bottom sheet min width and emphasized navigation broken ([#466](https://github.com/wanteddev/wds/issues/466)) ([190124f](https://github.com/wanteddev/wds/commit/190124fee95527874fd6dc8423478b53dd4f0846))
- **wds:** fixed css build script ([#474](https://github.com/wanteddev/wds/issues/474)) ([f87df26](https://github.com/wanteddev/wds/commit/f87df26b9944996d6ac5d2dba99ce49e0b4d9b14))
- **wds:** fixed design is incorrectly reflected when category is active ([#436](https://github.com/wanteddev/wds/issues/436)) ([a28afc5](https://github.com/wanteddev/wds/commit/a28afc5ed076b1e10308a4550bb241088fd79bdc))
- **wds:** fixed interaction colors to match the design ([#401](https://github.com/wanteddev/wds/issues/401)) ([835a201](https://github.com/wanteddev/wds/commit/835a201df1942ec0baf5c0f5972bcf87e6875f27))
- **wds:** fixed lint, build errors ([28e330f](https://github.com/wanteddev/wds/commit/28e330f01bf767943734025aab793582c3cfbaf4))
- **wds:** fixed use controllable state ([89b275e](https://github.com/wanteddev/wds/commit/89b275efd90cb80c2a8d757b8e75838a987ca4cb))
- **wds:** floating top navigation in bottom modal, gradient is not working ([#449](https://github.com/wanteddev/wds/issues/449)) ([643bc45](https://github.com/wanteddev/wds/commit/643bc45bf488d43b7250752b67679dab2401e647))
- **wds:** framed style params to optional ([6663bea](https://github.com/wanteddev/wds/commit/6663bea111e2fa35ded6247f3df26facfbff80de))
- **wds:** incorrect z-index of action area within modal ([#379](https://github.com/wanteddev/wds/issues/379)) ([364321a](https://github.com/wanteddev/wds/commit/364321a99d910eef781d849b8d6670cd5390bf57))
- **wds:** modal trigger fix strange behavior ([#384](https://github.com/wanteddev/wds/issues/384)) ([9558aca](https://github.com/wanteddev/wds/commit/9558aca5a29f896f9a71a4f11fb907c0d9d33e7e))
- **wds:** push badge is not display when position is middle right ([#430](https://github.com/wanteddev/wds/issues/430)) ([5f30f69](https://github.com/wanteddev/wds/commit/5f30f69a2a5c83a0ec9258f38fa36afe1833c707))
- **wds:** snackbar extraContent gap to 8px ([#467](https://github.com/wanteddev/wds/issues/467)) ([171cabc](https://github.com/wanteddev/wds/commit/171cabc76fe2e00ca6e4b1093c6fda25ca2c6408))
- **wds:** theme spacing incorrect values fixed ([#377](https://github.com/wanteddev/wds/issues/377)) ([9413bb0](https://github.com/wanteddev/wds/commit/9413bb0a258e0d746a2d5af9a6fa01620bb86c60))
- **wds:** thumbnail reload when src is changed ([#431](https://github.com/wanteddev/wds/issues/431)) ([ee8ef93](https://github.com/wanteddev/wds/commit/ee8ef93082df8c15b7b3130e9c05e884879c8512))
- **wds:** unnecessary props being passed when disablePortal is true ([#369](https://github.com/wanteddev/wds/issues/369)) ([459ad31](https://github.com/wanteddev/wds/commit/459ad31aa13286ec5360fea6635206a45e1d9006))

### Features

- **eslint-plugin-wds:** create eslint plugin for wds package ([#405](https://github.com/wanteddev/wds/issues/405)) ([fe50f57](https://github.com/wanteddev/wds/commit/fe50f57e5673bcbab329df724a1192dedf953adf))
- support react 19.2, next 16-beta ([#463](https://github.com/wanteddev/wds/issues/463)) ([9ae4911](https://github.com/wanteddev/wds/commit/9ae4911d36be089dd2b5d2c788f6db16afa0e1b7))
- tsup to tsdown migration ([#472](https://github.com/wanteddev/wds/issues/472)) ([f2a81f6](https://github.com/wanteddev/wds/commit/f2a81f6f23a85d5a090120ecd8fe21e8862c6ecc))
- **wds-codemod:** add codemod for dialog button migration ([#383](https://github.com/wanteddev/wds/issues/383)) ([be917da](https://github.com/wanteddev/wds/commit/be917da357874bf638fd93581e17d7d8e30cadec))
- **wds-codemod:** add popover content migration codemod ([#456](https://github.com/wanteddev/wds/issues/456)) ([2909ecb](https://github.com/wanteddev/wds/commit/2909ecb126fa4e260b686178e359837ec0783a0c))
- **wds-nextjs:** support next 16 ([#473](https://github.com/wanteddev/wds/issues/473)) ([a4bfa0b](https://github.com/wanteddev/wds/commit/a4bfa0bbefbd65300db3eaf2ce0b503c5b3aa235))
- **wds-theme:** add background transparent token ([#424](https://github.com/wanteddev/wds/issues/424)) ([f0d5fee](https://github.com/wanteddev/wds/commit/f0d5feeb4f70a82247bd6507d2994410f0a54ddf))
- **wds,wds-codemod:** add tooltip size options ([#439](https://github.com/wanteddev/wds/issues/439)) ([cdf7466](https://github.com/wanteddev/wds/commit/cdf7466d0f12a728c28de53b208806608f0b4ee1))
- **wds,wds-lottie,wds-engine:** export props for all components ([#357](https://github.com/wanteddev/wds/issues/357)) ([d469480](https://github.com/wanteddev/wds/commit/d4694801bfd04bc8d68d2b1fa8eb94e58cc7ef40))
- **wds,wds-theme,wds-codemod:** add spread shadow theme, update popover design ([#440](https://github.com/wanteddev/wds/issues/440)) ([b42729c](https://github.com/wanteddev/wds/commit/b42729cddc6409abf4deab71fad2ae3e1a4bc964))
- **wds,wds-theme:** add dropShadow token and change modal shadow ([#423](https://github.com/wanteddev/wds/issues/423)) ([80d6d75](https://github.com/wanteddev/wds/commit/80d6d75bfa35916c940e4c6914e4fe1f768fe31e))
- **wds:** add aria label to modal close button ([#372](https://github.com/wanteddev/wds/issues/372)) ([eedd22c](https://github.com/wanteddev/wds/commit/eedd22c1709d786efa05a1502ae2a2c8faa52563))
- **wds:** add background blur in select, select multiple ([#426](https://github.com/wanteddev/wds/issues/426)) ([b7448b9](https://github.com/wanteddev/wds/commit/b7448b9e32f9f0c0dae47ccb50eabbc9c0fc767b))
- **wds:** add background color in text field, text area ([#427](https://github.com/wanteddev/wds/issues/427)) ([056303b](https://github.com/wanteddev/wds/commit/056303bd24cb4da40abb0c8b7661485ba93c607e))
- **wds:** add controllable peek height on bottom sheet ([#444](https://github.com/wanteddev/wds/issues/444)) ([df0d8d8](https://github.com/wanteddev/wds/commit/df0d8d8cd7ff0b18285690d41c14677058e0d84d))
- **wds:** add data attribute for resolved position in popper ([#465](https://github.com/wanteddev/wds/issues/465)) ([0251618](https://github.com/wanteddev/wds/commit/0251618cb5b91bead0e4c8ff4f8130c82ac96ba0))
- **wds:** add disableRemoveScroll prop in alert, modal ([#452](https://github.com/wanteddev/wds/issues/452)) ([e9c917a](https://github.com/wanteddev/wds/commit/e9c917ac13646742d17ba15927d9237f3fa4307b))
- **wds:** add framedStyle utility ([#393](https://github.com/wanteddev/wds/issues/393)) ([6a10345](https://github.com/wanteddev/wds/commit/6a10345c6378cc7f3fb9de2e6771c988ae4cb6c3))
- **wds:** add gap in pagination wrapper ([#446](https://github.com/wanteddev/wds/issues/446)) ([8542092](https://github.com/wanteddev/wds/commit/85420922401bb9ba1d70773b58018a63b29ce20a))
- **wds:** add haptic feedback for switch, bottom navigation and bottom navigation style change ([#412](https://github.com/wanteddev/wds/issues/412)) ([b6e7695](https://github.com/wanteddev/wds/commit/b6e7695ac43801de2bf47ae80723fd48272b3f6a))
- **wds:** add list cell content thumbnail, value variant ([b0047f4](https://github.com/wanteddev/wds/commit/b0047f4d6185733d1aa6d730f586fbf2af6a162a))
- **wds:** add min width for popover ([#442](https://github.com/wanteddev/wds/issues/442)) ([faed666](https://github.com/wanteddev/wds/commit/faed666531928ed36ac707ac0c4aeff3f67df3b3))
- **wds:** add overlay prop in thumbnail ([#451](https://github.com/wanteddev/wds/issues/451)) ([cab0446](https://github.com/wanteddev/wds/commit/cab0446f75787cd27fb36e3dd2649e78d0d294d6))
- **wds:** add search, display variant in top navigation and updated design ([#447](https://github.com/wanteddev/wds/issues/447)) ([1d02fd5](https://github.com/wanteddev/wds/commit/1d02fd535f83eb71e2fa5804c3f22638a198ea13))
- **wds:** add support top navigation button color prop ([#457](https://github.com/wanteddev/wds/issues/457)) ([2a06be6](https://github.com/wanteddev/wds/commit/2a06be610f28dccc50dd5cfc0180ea748841adba))
- **wds:** add tab list item disabled design ([#458](https://github.com/wanteddev/wds/issues/458)) ([4a44480](https://github.com/wanteddev/wds/commit/4a44480766bcb2c10933d4f12d80f8b71276a6a4))
- **wds:** add tabIndex for accordion ([#429](https://github.com/wanteddev/wds/issues/429)) ([b896806](https://github.com/wanteddev/wds/commit/b896806122c7038953a975d7601be40fd7304a7b))
- **wds:** add test codes for wds components ([#445](https://github.com/wanteddev/wds/issues/445)) ([f5cb256](https://github.com/wanteddev/wds/commit/f5cb2565122be1d8c332546fc9dd0c6a1ef04ad6))
- **wds:** add text ellipsis in horizontal progress tracker ([#459](https://github.com/wanteddev/wds/issues/459)) ([ba9f76d](https://github.com/wanteddev/wds/commit/ba9f76d1945c5c874d7a45b069b0fd308a6da764))
- **wds:** add text-button variant in text field content ([#425](https://github.com/wanteddev/wds/issues/425)) ([cdcf2f0](https://github.com/wanteddev/wds/commit/cdcf2f02a69fe8defbddfc641276c09549c94f93))
- **wds:** adjust the spacing according to the contents of the menu ([#398](https://github.com/wanteddev/wds/issues/398)) ([9b411a1](https://github.com/wanteddev/wds/commit/9b411a1fed3769034cbdf956fcae3e159851ad21))
- **wds:** apply catalog for dependecies and cleanup codemod ([#374](https://github.com/wanteddev/wds/issues/374)) ([d3c9bed](https://github.com/wanteddev/wds/commit/d3c9bed1a7637357687b84fdd70877bf0de9b38c))
- **wds:** apply design qa for framed style ([#395](https://github.com/wanteddev/wds/issues/395)) ([8e68779](https://github.com/wanteddev/wds/commit/8e687798d60624e7a6b257b52d41678a777b3ff6))
- **wds:** apply framed style design QA ([#417](https://github.com/wanteddev/wds/issues/417)) ([57fd3bf](https://github.com/wanteddev/wds/commit/57fd3bfb805389bb0b6e5c026e62425b40e1f401))
- **wds:** apply min, max time for time picker ([#396](https://github.com/wanteddev/wds/issues/396)) ([eff6133](https://github.com/wanteddev/wds/commit/eff6133f68f50dc9a961193cbc3570c82d5d4c29))
- **wds:** change menu max height to 416px ([#432](https://github.com/wanteddev/wds/issues/432)) ([5fb926a](https://github.com/wanteddev/wds/commit/5fb926ae00caa935986947ccbd5a3fdfa52671ae))
- **wds:** change some options to respond to dialog triggers ([#380](https://github.com/wanteddev/wds/issues/380)) ([8bf0d6a](https://github.com/wanteddev/wds/commit/8bf0d6a943291987fa499e7b636c02329a63240a))
- **wds:** change tooltip min width to unset ([#433](https://github.com/wanteddev/wds/issues/433)) ([5527196](https://github.com/wanteddev/wds/commit/5527196d28d9b332ad09ebf8c760a4cb23464969))
- **wds:** checkbox tight set true when use in list cell ([#397](https://github.com/wanteddev/wds/issues/397)) ([f41e011](https://github.com/wanteddev/wds/commit/f41e01140c732b5b445c46bb3895a1773e14ce93))
- **wds:** chip action in select render prop, change default color to alternative ([#468](https://github.com/wanteddev/wds/issues/468)) ([93848d8](https://github.com/wanteddev/wds/commit/93848d8a46264c8df1f815358cce7ab85ae27000))
- **wds:** fallback view mobile button size to small ([#448](https://github.com/wanteddev/wds/issues/448)) ([40c59b7](https://github.com/wanteddev/wds/commit/40c59b7f3bfeb0ad75eff66474d0fa0e6091313e))
- **wds:** fixed gap for popover heading ([#443](https://github.com/wanteddev/wds/issues/443)) ([6d35ee2](https://github.com/wanteddev/wds/commit/6d35ee2a85a0edd5e854b08d8e0a059f68b94356))
- **wds:** improve accesibility pagination dots ([#437](https://github.com/wanteddev/wds/issues/437)) ([fc115d5](https://github.com/wanteddev/wds/commit/fc115d516f6890d7db48e3e3efb381e5ac52b924))
- **wds:** improve accessibility of menu-type components ([#371](https://github.com/wanteddev/wds/issues/371)) ([fe4d80d](https://github.com/wanteddev/wds/commit/fe4d80d0d631146d7f956bafc4a87e1d6bf980f3))
- **wds:** improve accessibility of snackbar and toast aria-live ([#373](https://github.com/wanteddev/wds/issues/373)) ([dd57b74](https://github.com/wanteddev/wds/commit/dd57b74a7fdda09f14e9c08a60f3c83e5da42dce))
- **wds:** improve accessibility using the autocomplete aria-activedescendant option ([#370](https://github.com/wanteddev/wds/issues/370)) ([541ab1d](https://github.com/wanteddev/wds/commit/541ab1d8f00cd2bca5810b098f7414567269ad23))
- **wds:** improve detail in switch interaction style ([#364](https://github.com/wanteddev/wds/issues/364)) ([9f72176](https://github.com/wanteddev/wds/commit/9f72176cf09519586339e371aa1d3a1e36a6436a))
- **wds:** improve radio accessibility without name prop ([8001193](https://github.com/wanteddev/wds/commit/8001193aca328d72c91a9563946ada390e7560af))
- **wds:** list cell is always defined as a clickable element, so make it focusable ([032d4b4](https://github.com/wanteddev/wds/commit/032d4b4d5bae72e59b893a0d194e9dc53137b335))
- **wds:** modify aria modal attribute appropriately ([#462](https://github.com/wanteddev/wds/issues/462)) ([424984c](https://github.com/wanteddev/wds/commit/424984cdff2b781b01c715d2a13a318e8dcf7e94))
- **wds:** pagination button width to fit-content ([#415](https://github.com/wanteddev/wds/issues/415)) ([7ee3cbf](https://github.com/wanteddev/wds/commit/7ee3cbfa3bde4b9d968d1c188962c6c3c3fa1e95))
- **wds:** pagination leading, trailing content should render only extended variant ([#450](https://github.com/wanteddev/wds/issues/450)) ([c409cf8](https://github.com/wanteddev/wds/commit/c409cf80ef68702c3c728b18f71c74ff02af82c5))
- **wds:** provide ListCellContent as a subcomponent instead of ListCellContent ([#362](https://github.com/wanteddev/wds/issues/362)) ([c072e73](https://github.com/wanteddev/wds/commit/c072e7351e60487380a1ea1235af8ac76a724e91))
- **wds:** radix scroll area downgrade ([96ce26d](https://github.com/wanteddev/wds/commit/96ce26d061e3c294f8a02476707bfdda882e9725))
- **wds:** remove hover interaction in touch device ([#411](https://github.com/wanteddev/wds/issues/411)) ([768e641](https://github.com/wanteddev/wds/commit/768e641a3bd7e99d1420e0ccf6926eb980cc9c60))
- **wds:** remove unnecessary will change ([#464](https://github.com/wanteddev/wds/issues/464)) ([9b37b7f](https://github.com/wanteddev/wds/commit/9b37b7f246ff8960ac17592934e6072848ae914e))
- **wds:** support disableFocusScope, disableAriaHiddenOthers and update popover design ([#461](https://github.com/wanteddev/wds/issues/461)) ([6e88723](https://github.com/wanteddev/wds/commit/6e887231b3354bb00c6a48c3e43f685b29e65819))
- **wds:** support tight icon for icon button ([#414](https://github.com/wanteddev/wds/issues/414)) ([0408c8c](https://github.com/wanteddev/wds/commit/0408c8c7d8c5cf8eb097f29746dcf6f40b511236))
- **wds:** text area use trailing content instead of invalid icon ([#391](https://github.com/wanteddev/wds/issues/391)) ([e849cb4](https://github.com/wanteddev/wds/commit/e849cb444c12a310fcba5359fb5c83bfd8c0e925))
- **wds:** top navigation background to transparent when scrolled is false ([#428](https://github.com/wanteddev/wds/issues/428)) ([2f73590](https://github.com/wanteddev/wds/commit/2f73590b5a40220b162d8b3ce0290cccd9d96d04))
- **wds:** when background is true in action area, divider to mask gradient ([#441](https://github.com/wanteddev/wds/issues/441)) ([e31950e](https://github.com/wanteddev/wds/commit/e31950ea539b657e890a4966eb89bc831b11eb7a))
- **wds:** when interaction should false, not disappear divider ([cd73edd](https://github.com/wanteddev/wds/commit/cd73edd871c02bed41f82dbdbfa32e5bef8c1024))
- **wds:** 접근성을 위해 DialogTrigger, ModalTrigger 제공 ([#356](https://github.com/wanteddev/wds/issues/356)) ([23ec860](https://github.com/wanteddev/wds/commit/23ec8609dbf1b6e1e576d83eac9165f98599d294))

# [3.0.0-alpha.0](https://github.com/wanteddev/wds/compare/v2.5.0...v3.0.0-alpha.0) (2025-10-17)

### Bug Fixes

- **wds,wds-codemod:** migration position in menu, select, autocomplete ([#460](https://github.com/wanteddev/wds/issues/460)) ([f6a79c3](https://github.com/wanteddev/wds/commit/f6a79c34804bce989f620d71dde186f06e83a891))
- **wds:** add handle for thumbnail width is undefined ([622d75a](https://github.com/wanteddev/wds/commit/622d75ac0e1123a9c0c2281b6405ddcd91d289c3))
- **wds:** avatar border radius is not match design ([#453](https://github.com/wanteddev/wds/issues/453)) ([4bccb8c](https://github.com/wanteddev/wds/commit/4bccb8c2e78997d0470762ea0bcbbdaf6c3d0a37))
- **wds:** category panel supports sx prop ([7110af3](https://github.com/wanteddev/wds/commit/7110af34d39ef43cef44677eeae3d6950f23d3a8))
- **wds:** fix focus ring on radio, checkbox when tight is true ([a621573](https://github.com/wanteddev/wds/commit/a621573610952d82eab871c6dedcf26eeee83040))
- **wds:** fixed align to center tooltip close button ([#435](https://github.com/wanteddev/wds/issues/435)) ([94f42a0](https://github.com/wanteddev/wds/commit/94f42a02db8f5786163824c8de097ebd342a5b6c))
- **wds:** fixed design is incorrectly reflected when category is active ([#436](https://github.com/wanteddev/wds/issues/436)) ([d6e1ab5](https://github.com/wanteddev/wds/commit/d6e1ab559864399db0b75c0e79a81eb7ed3812fe))
- **wds:** fixed interaction colors to match the design ([#401](https://github.com/wanteddev/wds/issues/401)) ([929b93e](https://github.com/wanteddev/wds/commit/929b93ef143bf64d0a1a87e60afa2488b8090396))
- **wds:** floating top navigation in bottom modal, gradient is not working ([#449](https://github.com/wanteddev/wds/issues/449)) ([bc25b89](https://github.com/wanteddev/wds/commit/bc25b89d0fbcb955f46f917a1b1f982f186a97b5))
- **wds:** framed style params to optional ([888a636](https://github.com/wanteddev/wds/commit/888a63654679febf277a83fd8990fd021d10dcf7))
- **wds:** incorrect z-index of action area within modal ([#379](https://github.com/wanteddev/wds/issues/379)) ([ddc7233](https://github.com/wanteddev/wds/commit/ddc7233843bcefe3de593cc1bf477a0ff905ed2a))
- **wds:** modal trigger fix strange behavior ([#384](https://github.com/wanteddev/wds/issues/384)) ([827b86b](https://github.com/wanteddev/wds/commit/827b86be1dbe84ecea3150dcf87607b161030816))
- **wds:** push badge is not display when position is middle right ([#430](https://github.com/wanteddev/wds/issues/430)) ([3a34c35](https://github.com/wanteddev/wds/commit/3a34c35e9bfab1c90dd921aa57c4996e761a6743))
- **wds:** theme spacing incorrect values fixed ([#377](https://github.com/wanteddev/wds/issues/377)) ([552ed2a](https://github.com/wanteddev/wds/commit/552ed2a6ac5c9b2490ab52fc884c95927fedae7f))
- **wds:** thumbnail reload when src is changed ([#431](https://github.com/wanteddev/wds/issues/431)) ([9754ebf](https://github.com/wanteddev/wds/commit/9754ebf27cbb3863c8c42dc698735a8580ccd337))
- **wds:** unnecessary props being passed when disablePortal is true ([#369](https://github.com/wanteddev/wds/issues/369)) ([7138e33](https://github.com/wanteddev/wds/commit/7138e33d3d28e77a8e4812ddf099637eb70f225d))

### Features

- **eslint-plugin-wds:** create eslint plugin for wds package ([#405](https://github.com/wanteddev/wds/issues/405)) ([cd6b8ba](https://github.com/wanteddev/wds/commit/cd6b8ba8c797517d12cccd6761cfd28cdf8cecb1))
- support react 19.2, next 16-beta ([#463](https://github.com/wanteddev/wds/issues/463)) ([5346208](https://github.com/wanteddev/wds/commit/5346208898ff4853a094f247c0513c3d5b512f46))
- **wds-codemod:** add codemod for dialog button migration ([#383](https://github.com/wanteddev/wds/issues/383)) ([c27cafe](https://github.com/wanteddev/wds/commit/c27cafe6a535a2190410fbe3a8efc8f4b9f92fc8))
- **wds-codemod:** add popover content migration codemod ([#456](https://github.com/wanteddev/wds/issues/456)) ([eef499e](https://github.com/wanteddev/wds/commit/eef499e59a101c8a0c5b07f3047e95f59f1b02ee))
- **wds-theme:** add background transparent token ([#424](https://github.com/wanteddev/wds/issues/424)) ([0b5a4d4](https://github.com/wanteddev/wds/commit/0b5a4d4ce81f20b3e2c1e5888738fe2d31b52405))
- **wds,wds-codemod:** add tooltip size options ([#439](https://github.com/wanteddev/wds/issues/439)) ([439851a](https://github.com/wanteddev/wds/commit/439851a5b48edb983ab1cb96a43c136dd395e3a9))
- **wds,wds-lottie,wds-engine:** export props for all components ([#357](https://github.com/wanteddev/wds/issues/357)) ([0dc2fc3](https://github.com/wanteddev/wds/commit/0dc2fc3b69af5aa4c69d462b1274be96e849b7aa))
- **wds,wds-theme,wds-codemod:** add spread shadow theme, update popover design ([#440](https://github.com/wanteddev/wds/issues/440)) ([a08215c](https://github.com/wanteddev/wds/commit/a08215cf636a254550ea67ca2bd03ef703198afe))
- **wds,wds-theme:** add dropShadow token and change modal shadow ([#423](https://github.com/wanteddev/wds/issues/423)) ([c5b3287](https://github.com/wanteddev/wds/commit/c5b32877bc7328d7d2ab4f52064ed47ad3f96a4e))
- **wds:** add aria label to modal close button ([#372](https://github.com/wanteddev/wds/issues/372)) ([ef949f9](https://github.com/wanteddev/wds/commit/ef949f938f0b13ca43e6d41194cd92f5cb3e3312))
- **wds:** add background blur in select, select multiple ([#426](https://github.com/wanteddev/wds/issues/426)) ([1a53bc9](https://github.com/wanteddev/wds/commit/1a53bc94b65393fe18de6505bf719ce1f1d905bb))
- **wds:** add background color in text field, text area ([#427](https://github.com/wanteddev/wds/issues/427)) ([77fa521](https://github.com/wanteddev/wds/commit/77fa5212aa0329014b0c63696d244f026b9feab4))
- **wds:** add controllable peek height on bottom sheet ([#444](https://github.com/wanteddev/wds/issues/444)) ([2a90e99](https://github.com/wanteddev/wds/commit/2a90e99f3ec7dac705800dadb9a7bcadea53553a))
- **wds:** add disableRemoveScroll prop in alert, modal ([#452](https://github.com/wanteddev/wds/issues/452)) ([7bbbf62](https://github.com/wanteddev/wds/commit/7bbbf62d4b5a44f0bb060e920087970d36cc4200))
- **wds:** add framedStyle utility ([#393](https://github.com/wanteddev/wds/issues/393)) ([73873bb](https://github.com/wanteddev/wds/commit/73873bb8de04b469cecede73c3a850862fbe147c))
- **wds:** add gap in pagination wrapper ([#446](https://github.com/wanteddev/wds/issues/446)) ([e575d7d](https://github.com/wanteddev/wds/commit/e575d7dab7a18f24e6a89fa90bdb0069b47f6fb1))
- **wds:** add haptic feedback for switch, bottom navigation and bottom navigation style change ([#412](https://github.com/wanteddev/wds/issues/412)) ([e542564](https://github.com/wanteddev/wds/commit/e5425648c1389723d79f920835ad5ec0f45f8ee9))
- **wds:** add list cell content thumbnail, value variant ([19d6fcd](https://github.com/wanteddev/wds/commit/19d6fcd09288ea3cd06f462941e5a91be21f2045))
- **wds:** add min width for popover ([#442](https://github.com/wanteddev/wds/issues/442)) ([86f0fec](https://github.com/wanteddev/wds/commit/86f0fec981a40c8f1951a4aaa69eab85e2a3494c))
- **wds:** add overlay prop in thumbnail ([#451](https://github.com/wanteddev/wds/issues/451)) ([98af0a8](https://github.com/wanteddev/wds/commit/98af0a8568557bb69c6307838b56c82385183eff))
- **wds:** add search, display variant in top navigation and updated design ([#447](https://github.com/wanteddev/wds/issues/447)) ([84f9450](https://github.com/wanteddev/wds/commit/84f94500700ab1dd394229ddd39bedada481915a))
- **wds:** add support top navigation button color prop ([#457](https://github.com/wanteddev/wds/issues/457)) ([2092d04](https://github.com/wanteddev/wds/commit/2092d0400562396dd3e2bd6cb78324ead923ebca))
- **wds:** add tab list item disabled design ([#458](https://github.com/wanteddev/wds/issues/458)) ([65fc6d6](https://github.com/wanteddev/wds/commit/65fc6d661d8905cb9cdf326b4b3db14187bdaf35))
- **wds:** add tabIndex for accordion ([#429](https://github.com/wanteddev/wds/issues/429)) ([c254a41](https://github.com/wanteddev/wds/commit/c254a4105f0458d0867c46425312244545673bdf))
- **wds:** add test codes for wds components ([#445](https://github.com/wanteddev/wds/issues/445)) ([6cd1780](https://github.com/wanteddev/wds/commit/6cd1780fbbab062ff21696e60b72a1dd79f65a09))
- **wds:** add text ellipsis in horizontal progress tracker ([#459](https://github.com/wanteddev/wds/issues/459)) ([9b6b3b6](https://github.com/wanteddev/wds/commit/9b6b3b65637b2b745226e15dc8ed40d927039b4b))
- **wds:** add text-button variant in text field content ([#425](https://github.com/wanteddev/wds/issues/425)) ([01c0d63](https://github.com/wanteddev/wds/commit/01c0d63d0bf17dc116c24e28d2114641ea716fad))
- **wds:** adjust the spacing according to the contents of the menu ([#398](https://github.com/wanteddev/wds/issues/398)) ([bde0096](https://github.com/wanteddev/wds/commit/bde00964c7085bb06a017b4cf05d80f99e85f809))
- **wds:** apply catalog for dependecies and cleanup codemod ([#374](https://github.com/wanteddev/wds/issues/374)) ([a792958](https://github.com/wanteddev/wds/commit/a79295863ca728384c309c5931de94173a2f896a))
- **wds:** apply design qa for framed style ([#395](https://github.com/wanteddev/wds/issues/395)) ([f205847](https://github.com/wanteddev/wds/commit/f2058476e63f36ea85ee8e792aec1ff3dd780473))
- **wds:** apply framed style design QA ([#417](https://github.com/wanteddev/wds/issues/417)) ([470729e](https://github.com/wanteddev/wds/commit/470729e980deb2cb558199bb66ee85ef7b4ff5c4))
- **wds:** apply min, max time for time picker ([#396](https://github.com/wanteddev/wds/issues/396)) ([2a9042b](https://github.com/wanteddev/wds/commit/2a9042b4ecd2070437e0c6840b9a46667cdc1a15))
- **wds:** change menu max height to 416px ([#432](https://github.com/wanteddev/wds/issues/432)) ([fdbacfe](https://github.com/wanteddev/wds/commit/fdbacfe6b0e3abaf751fe8f4925c834b522a424c))
- **wds:** change some options to respond to dialog triggers ([#380](https://github.com/wanteddev/wds/issues/380)) ([34fc8c9](https://github.com/wanteddev/wds/commit/34fc8c95fbddc32f3b75901d64026cb7ee39af9d))
- **wds:** change tooltip min width to unset ([#433](https://github.com/wanteddev/wds/issues/433)) ([38b62d4](https://github.com/wanteddev/wds/commit/38b62d4ded87ec38fa9c4bd4345b02ad7a9c8b82))
- **wds:** checkbox tight set true when use in list cell ([#397](https://github.com/wanteddev/wds/issues/397)) ([d6f94db](https://github.com/wanteddev/wds/commit/d6f94db244498f62a21a0799ef520cabe36edb9c))
- **wds:** fallback view mobile button size to small ([#448](https://github.com/wanteddev/wds/issues/448)) ([699bd63](https://github.com/wanteddev/wds/commit/699bd638e296c8e26bbf0840a6cbfbd5fa872414))
- **wds:** fixed gap for popover heading ([#443](https://github.com/wanteddev/wds/issues/443)) ([f591bba](https://github.com/wanteddev/wds/commit/f591bbaa15eb720a55e6e627bef063914346bde3))
- **wds:** improve accesibility pagination dots ([#437](https://github.com/wanteddev/wds/issues/437)) ([087078c](https://github.com/wanteddev/wds/commit/087078c5d58faccd002f6e015d9ba2f3b80eeb14))
- **wds:** improve accessibility of menu-type components ([#371](https://github.com/wanteddev/wds/issues/371)) ([9d4f76e](https://github.com/wanteddev/wds/commit/9d4f76e68fc0aa976eeba30390b0389e56a5a35e))
- **wds:** improve accessibility of snackbar and toast aria-live ([#373](https://github.com/wanteddev/wds/issues/373)) ([ea6e912](https://github.com/wanteddev/wds/commit/ea6e912f78928a969520a54a08f5ce7a44764320))
- **wds:** improve accessibility using the autocomplete aria-activedescendant option ([#370](https://github.com/wanteddev/wds/issues/370)) ([17b7bf9](https://github.com/wanteddev/wds/commit/17b7bf9783df5a03fd444ac646fc84295f172234))
- **wds:** improve detail in switch interaction style ([#364](https://github.com/wanteddev/wds/issues/364)) ([4ab5b94](https://github.com/wanteddev/wds/commit/4ab5b94a9be3dfbb557fd3061ed288b7c928a4f8))
- **wds:** improve radio accessibility without name prop ([2de8e76](https://github.com/wanteddev/wds/commit/2de8e763249e34ceb717f621e4ea55a5a985fd65))
- **wds:** list cell is always defined as a clickable element, so make it focusable ([56b4d9f](https://github.com/wanteddev/wds/commit/56b4d9f8e973e2c4609e8cf7c5e84b359183ba1a))
- **wds:** modify aria modal attribute appropriately ([#462](https://github.com/wanteddev/wds/issues/462)) ([2a5fc69](https://github.com/wanteddev/wds/commit/2a5fc6969f30b8827e028166be41abd443390032))
- **wds:** pagination button width to fit-content ([#415](https://github.com/wanteddev/wds/issues/415)) ([f18ab84](https://github.com/wanteddev/wds/commit/f18ab84e6511122c1c80e6a62ce90f62e8191325))
- **wds:** pagination leading, trailing content should render only extended variant ([#450](https://github.com/wanteddev/wds/issues/450)) ([5270be5](https://github.com/wanteddev/wds/commit/5270be5fea03118fe7f75adc3c50206050d4c06b))
- **wds:** provide ListCellContent as a subcomponent instead of ListCellContent ([#362](https://github.com/wanteddev/wds/issues/362)) ([96c005b](https://github.com/wanteddev/wds/commit/96c005bb5bab57a7b211156e574d8b17e14bb8aa))
- **wds:** remove hover interaction in touch device ([#411](https://github.com/wanteddev/wds/issues/411)) ([8bd6522](https://github.com/wanteddev/wds/commit/8bd65223ebf35371247460f130fc50e80ac3dce4))
- **wds:** support disableFocusScope, disableAriaHiddenOthers and update popover design ([#461](https://github.com/wanteddev/wds/issues/461)) ([a0e913b](https://github.com/wanteddev/wds/commit/a0e913b7cdcfbe559fb60be1a8e312cf6017bf34))
- **wds:** support tight icon for icon button ([#414](https://github.com/wanteddev/wds/issues/414)) ([214ed92](https://github.com/wanteddev/wds/commit/214ed92114dfa114e979042299d469aa3f72cf35))
- **wds:** text area use trailing content instead of invalid icon ([#391](https://github.com/wanteddev/wds/issues/391)) ([e03525f](https://github.com/wanteddev/wds/commit/e03525fa61d89c789a6f37c73ca3d092f5394046))
- **wds:** top navigation background to transparent when scrolled is false ([#428](https://github.com/wanteddev/wds/issues/428)) ([3e67d54](https://github.com/wanteddev/wds/commit/3e67d5441617edced3e6b9ebb9bd500b709a74c5))
- **wds:** when background is true in action area, divider to mask gradient ([#441](https://github.com/wanteddev/wds/issues/441)) ([1a426b5](https://github.com/wanteddev/wds/commit/1a426b5879827131067fe102dc05610e82e4f06c))
- **wds:** 접근성을 위해 DialogTrigger, ModalTrigger 제공 ([#356](https://github.com/wanteddev/wds/issues/356)) ([497c219](https://github.com/wanteddev/wds/commit/497c21940563b294dcedcf0d7e72fd268559f63f))

# [2.6.0](https://github.com/wanteddev/wds/compare/v2.5.0...v2.6.0) (2025-11-05)

### Features

- **wds,wds-icon:** icon figma sync and new code connect publish ([#470](https://github.com/wanteddev/wds/issues/470)) ([a4644d6](https://github.com/wanteddev/wds/commit/a4644d6dfc0b89b5073c7b62d996c5b4a75b300c))

# [2.5.0](https://github.com/wanteddev/wds/compare/v2.4.0...v2.5.0) (2025-10-02)

### Features

- **wds-icon:** sync icon ids with figma layers ([#454](https://github.com/wanteddev/wds/issues/454)) ([d7a1480](https://github.com/wanteddev/wds/commit/d7a1480822a63f254b4cf31add2c111ca269ed0f))
- **wds,wds-icon:** icon figma sync and new code connect publish ([#455](https://github.com/wanteddev/wds/issues/455)) ([19c8430](https://github.com/wanteddev/wds/commit/19c84302cff9a1db2f765d30733284be1917de98))

# [2.4.0](https://github.com/wanteddev/wds/compare/v2.3.10...v2.4.0) (2025-09-22)

### Features

- **wds,wds-icon:** icon figma sync and new code connect publish ([#438](https://github.com/wanteddev/wds/issues/438)) ([ea792d6](https://github.com/wanteddev/wds/commit/ea792d6ec85766aa56b6ee15bbd2302a504de39e))

## [2.3.10](https://github.com/wanteddev/wds/compare/v2.3.9...v2.3.10) (2025-09-03)

### Bug Fixes

- **wds:** input 컴포넌트의 wrapper를 클릭시 모바일 키보드가 올라오지 않음 ([#420](https://github.com/wanteddev/wds/issues/420)) ([5f9f179](https://github.com/wanteddev/wds/commit/5f9f179e631174352eef120a03355c8b6b8b9101))

## [2.3.9](https://github.com/wanteddev/wds/compare/v2.3.8...v2.3.9) (2025-09-02)

### Bug Fixes

- **wds:** value is not change in time picker if invalid date ([#416](https://github.com/wanteddev/wds/issues/416)) ([5a504bf](https://github.com/wanteddev/wds/commit/5a504bf7324c40c1109d17662ef43ef34f5f7940))

## [2.3.8](https://github.com/wanteddev/wds/compare/v2.3.7...v2.3.8) (2025-08-28)

### Bug Fixes

- **wds:** modal을 2중으로 사용하는 경우 기존 모달이 닫히는 이슈 ([#413](https://github.com/wanteddev/wds/issues/413)) ([955e02c](https://github.com/wanteddev/wds/commit/955e02c57d84a355b03667072adc8d35faba9859))

## [2.3.7](https://github.com/wanteddev/wds/compare/v2.3.6...v2.3.7) (2025-08-25)

### Bug Fixes

- **wds:** segmented control disabled not working ([#409](https://github.com/wanteddev/wds/issues/409)) ([2db160b](https://github.com/wanteddev/wds/commit/2db160b135a9c8ef94c6a276fa8b6b81b000a6fc))

## [2.3.6](https://github.com/wanteddev/wds/compare/v2.3.5...v2.3.6) (2025-08-20)

### Bug Fixes

- **wds:** card platform 모바일에서 card-caption typographyStyle 원복 ([#402](https://github.com/wanteddev/wds/issues/402)) ([2ba40b6](https://github.com/wanteddev/wds/commit/2ba40b6efc1fdd193b83414ac147f98e2dc59fe6))
- **wds:** fixed card list caption style when platform is mobile ([#404](https://github.com/wanteddev/wds/issues/404)) ([78de831](https://github.com/wanteddev/wds/commit/78de831b9ca810a40f91102660f64550755ccd29))
- **wds:** fixed modal pointerdownoutside not working, also export focus scope ([#403](https://github.com/wanteddev/wds/issues/403)) ([b305d76](https://github.com/wanteddev/wds/commit/b305d7606360bf3388884271b1b5506b9e67141f))

## [2.3.5](https://github.com/wanteddev/wds/compare/v2.3.4...v2.3.5) (2025-08-12)

### Bug Fixes

- **wds:** fixed modal dom mount delayed when open change ([#400](https://github.com/wanteddev/wds/issues/400)) ([100c7b9](https://github.com/wanteddev/wds/commit/100c7b9c89bb09bdaa30477bcc14159ba0a5dfd1))

## [2.3.4](https://github.com/wanteddev/wds/compare/v2.3.3...v2.3.4) (2025-08-11)

### Bug Fixes

- **wds:** fixed modal container delay when on click modal close button ([#399](https://github.com/wanteddev/wds/issues/399)) ([3d63593](https://github.com/wanteddev/wds/commit/3d63593913f8a32f27843b2c521b3983e2d6059e))

## [2.3.3](https://github.com/wanteddev/wds/compare/v2.3.2...v2.3.3) (2025-08-07)

### Bug Fixes

- **wds:** in popover add interface for dismissable layer ([#394](https://github.com/wanteddev/wds/issues/394)) ([68f61fb](https://github.com/wanteddev/wds/commit/68f61fbacb999027ac0869c213f2a4b35d89c48b))

## [2.3.2](https://github.com/wanteddev/wds/compare/v2.3.1...v2.3.2) (2025-08-06)

### Features

- **wds,wds-icon:** icon figma sync and new code connect publish ([#392](https://github.com/wanteddev/wds/issues/392)) ([0399e55](https://github.com/wanteddev/wds/commit/0399e557978c6cc2a310924d2ea3666a828a4fe7))

## [2.3.1](https://github.com/wanteddev/wds/compare/v2.3.0...v2.3.1) (2025-07-31)

### Bug Fixes

- **wds:** pagination select controllable state not working ([b27bc0a](https://github.com/wanteddev/wds/commit/b27bc0a555c8d311c59b2506944ed727ff3c2769))

## [2.3.1-alpha.0](https://github.com/wanteddev/wds/compare/v2.3.0...v2.3.1-alpha.0) (2025-07-31)

### Bug Fixes

- **wds:** pagination select controllable state not working ([45e8b85](https://github.com/wanteddev/wds/commit/45e8b85f410f9c588130bcd93b5272bf0d513782))

# [2.3.0](https://github.com/wanteddev/wds/compare/v2.2.0...v2.3.0) (2025-07-31)

### Bug Fixes

- **wds:** slider thumb border to outer border ([#386](https://github.com/wanteddev/wds/issues/386)) ([6fe6b67](https://github.com/wanteddev/wds/commit/6fe6b6707a31890ab03b6fe792c03706bcb8eafa))
- **wds:** when pinch zoomed slider pointer move not working in safari ([#387](https://github.com/wanteddev/wds/issues/387)) ([6c79a04](https://github.com/wanteddev/wds/commit/6c79a04fa97c71c576c930b9f9c7fe4b54d31ece))

### Features

- **wds,wds-icon:** icon figma sync and new code connect publish ([#388](https://github.com/wanteddev/wds/issues/388)) ([49a7d34](https://github.com/wanteddev/wds/commit/49a7d340e685e8c82832701a4d116fb5ab064678))

# [2.2.0](https://github.com/wanteddev/wds/compare/v2.1.0...v2.2.0) (2025-07-18)

### Bug Fixes

- **ci:** figma icon sync ios workflow error fix ([#367](https://github.com/wanteddev/wds/issues/367)) ([db618bc](https://github.com/wanteddev/wds/commit/db618bc690c5c4ac0d2b74211705864b0f127921))

### Features

- **wds,wds-icon:** icon figma sync and new code connect publish ([#368](https://github.com/wanteddev/wds/issues/368)) ([a3a7a02](https://github.com/wanteddev/wds/commit/a3a7a028394938e13ed4a62c0e7d4e7512b5e5be))

# [2.1.0](https://github.com/wanteddev/wds/compare/v2.0.4...v2.1.0) (2025-07-15)

### Bug Fixes

- **wds:** accordion hover시 divider가 사라지지 않음 ([#350](https://github.com/wanteddev/wds/issues/350)) ([a08ec94](https://github.com/wanteddev/wds/commit/a08ec94120fb5f732efda9fb1bf522ef23b28b18))
- **wds:** card thumbnail leading content가 비어 있을 때 정렬이 올바르게 되지 않음 ([#346](https://github.com/wanteddev/wds/issues/346)) ([3697a7a](https://github.com/wanteddev/wds/commit/3697a7a9ae0be4767f2c4a8402e4b17045137315))
- **wds:** failed to execute 'contains' on 'Node' 종속성 업데이트 ([#348](https://github.com/wanteddev/wds/issues/348)) ([bde9273](https://github.com/wanteddev/wds/commit/bde9273849ec2111bf4e8656787fd0913de2a77c))
- **wds:** list cell content로 text button을 사용할 경우 색상이 올바르지 않음 ([#349](https://github.com/wanteddev/wds/issues/349)) ([5b48ff0](https://github.com/wanteddev/wds/commit/5b48ff0978d16825cc2180e10ce86a022ed72039))
- **wds:** package 종속성 업데이트 ([5936b6a](https://github.com/wanteddev/wds/commit/5936b6a371a39aa23cd77fc088bf135972e79dcd))

### Features

- **wds:** animation presence 컴포넌트 추가 및 오버레이 컴포넌트 애니메이션 확장성 개선 ([#347](https://github.com/wanteddev/wds/issues/347)) ([bc83747](https://github.com/wanteddev/wds/commit/bc837471f2d48af46de9be57b54545f07fd2a637))
- **wds:** image loader deprecated 처리 ([#352](https://github.com/wanteddev/wds/issues/352)) ([df6f9ca](https://github.com/wanteddev/wds/commit/df6f9ca4946bd3aa55883725a58431682405089a))
- **wds:** scroll area transition 개선 ([#353](https://github.com/wanteddev/wds/issues/353)) ([bb55ee8](https://github.com/wanteddev/wds/commit/bb55ee8ecbc8116eb4e967c24bcd6f333c5895f6))
- **wds:** secion message negative 아이콘 변경 ([#354](https://github.com/wanteddev/wds/issues/354)) ([673341f](https://github.com/wanteddev/wds/commit/673341f5027dba475d8b5cb6ecdab705be4b21f8))
- **wds:** toast negative 아이콘 변경 ([#355](https://github.com/wanteddev/wds/issues/355)) ([89ed28d](https://github.com/wanteddev/wds/commit/89ed28d84cc40f604b623fd8aa70babfcaf207d9))

## [2.0.4](https://github.com/wanteddev/wds/compare/v2.0.3...v2.0.4) (2025-06-23)

### Bug Fixes

- **wds:** dot 형태 push-badge를 아이콘 버튼과 함께 사용할 때 크기가 올바르게 적용되지 않음 ([#337](https://github.com/wanteddev/wds/issues/337)) ([b919fb1](https://github.com/wanteddev/wds/commit/b919fb1a95d5b4b7075ef7f8b02bf9c51ab75847))
- **wds:** flexbox responsive 타입에 children이 잡히는 이슈 ([#338](https://github.com/wanteddev/wds/issues/338)) ([b7dac60](https://github.com/wanteddev/wds/commit/b7dac60d850edb685d0fd3d0f77f1ef4db224453))
- **wds:** text area SSR 환경에서 기본 높이가 올바르게 적용되지 않음 ([#335](https://github.com/wanteddev/wds/issues/335)) ([2c658c4](https://github.com/wanteddev/wds/commit/2c658c4555afd8c8a542c5b8825e2bdbebc117ba))
- **wds:** 사용하지 않는 pushBadge 인터페이스 제거 ([#340](https://github.com/wanteddev/wds/issues/340)) ([13cdd8a](https://github.com/wanteddev/wds/commit/13cdd8aa670006485422ae4891afa8dbdd020e8f))

### Features

- **wds:** avatar에 size number로 주입한 경우 대응 ([#339](https://github.com/wanteddev/wds/issues/339)) ([d5b1393](https://github.com/wanteddev/wds/commit/d5b1393d315a12e9d5c2287f3c85a0c29aaf743f))
- **wds:** card typography variant 커스터마이징 편의성 개선 ([#336](https://github.com/wanteddev/wds/issues/336)) ([c395e3c](https://github.com/wanteddev/wds/commit/c395e3c39ec0aa69862c1b258e727ebc393d4de2))
- **wds:** composeEventHandlers 내보내기 추가 ([#344](https://github.com/wanteddev/wds/issues/344)) ([face30b](https://github.com/wanteddev/wds/commit/face30b77ff59cdf2e8b0697c3c864c91b4e753a))
- **wds:** region config에 displayName 추가 ([#341](https://github.com/wanteddev/wds/issues/341)) ([bc0a933](https://github.com/wanteddev/wds/commit/bc0a9334a7513959ff4bc7069988a3edddbef267))
- **wds:** tooltip hover 모드일 때 enableOpenOnFocusVisibleOnly 옵션 추가 ([#345](https://github.com/wanteddev/wds/issues/345)) ([e419540](https://github.com/wanteddev/wds/commit/e419540c5c2171be75888f890510ff83aff6958f))
- **wds:** width, height, gap 속성에 number 타입 지원 추가 ([#343](https://github.com/wanteddev/wds/issues/343)) ([15b75fb](https://github.com/wanteddev/wds/commit/15b75fb5803769a666baccfdfd14298153e90eea))

## [2.0.3](https://github.com/wanteddev/wds/compare/v2.0.2...v2.0.3) (2025-06-10)

### Bug Fixes

- **wds:** time picker prop으로 주입된 views 가 반영되지 않음 ([#334](https://github.com/wanteddev/wds/issues/334)) ([cb39407](https://github.com/wanteddev/wds/commit/cb39407c1b670a3115b5d13d55ad42b856427c3c))
- **wds:** 일부 컴포넌트 context scope 분리로 의도치 않은 동작 개선 ([#332](https://github.com/wanteddev/wds/issues/332)) ([99efb19](https://github.com/wanteddev/wds/commit/99efb19830f4a19586354ec322fb9c027aca9793))

### Features

- **wds:** snackbar, toast, dialog 컴포넌트 hook을 이용하지 않고 단독으로 사용할 수 있도록 지원 추가 ([#333](https://github.com/wanteddev/wds/issues/333)) ([012faba](https://github.com/wanteddev/wds/commit/012faba59f71f38a9883b3bf3c66afeb82bec4cb))

## [2.0.2](https://github.com/wanteddev/wds/compare/v2.0.1...v2.0.2) (2025-05-23)

### Bug Fixes

- **wds:** push badge invisible 값의 의미가 뒤바뀐 현상 ([#329](https://github.com/wanteddev/wds/issues/329)) ([f1ade6c](https://github.com/wanteddev/wds/commit/f1ade6c4f371b1c9b3f94073bd14471e8deeaf60))

### Features

- **wds,wds-icon:** icon figma sync and new code connect publish ([#327](https://github.com/wanteddev/wds/issues/327)) ([358154b](https://github.com/wanteddev/wds/commit/358154b01b72ba89cd6d7ba2c649c091c29a26f6))
- **wds:** control component WAI-ARIA 조정 ([#330](https://github.com/wanteddev/wds/issues/330)) ([f83f6cc](https://github.com/wanteddev/wds/commit/f83f6ccea852373dd8d222d74780c3d648fca649))
- **wds:** push badge animation 자연스럽게 수정 ([9174900](https://github.com/wanteddev/wds/commit/917490026a4b4e4c5b4c4ab05f31411502002a79))
- **wds:** table 색상 변경 및 커스터마이즈 용이성 개선 ([#331](https://github.com/wanteddev/wds/issues/331)) ([ee7c829](https://github.com/wanteddev/wds/commit/ee7c8297923c670fc450ace2c94d816a9352f2e3))

## [2.0.1](https://github.com/wanteddev/wds/compare/v2.0.0...v2.0.1) (2025-05-12)

### Bug Fixes

- **wds:** icon button backgroud, normal의 경우 medium, small 을 지원하지 않도록 변경 ([#325](https://github.com/wanteddev/wds/issues/325)) ([85297ad](https://github.com/wanteddev/wds/commit/85297ad78a28e8f173aeca15609aa13d07fa8b72))
- **wds:** list text에 ellipsis, text-align이 올바르게 동작하지 않음 ([882dadc](https://github.com/wanteddev/wds/commit/882dadcb687a9aab2aab9218a6f2aa37472638e4))
- **wds:** 툴팁 trigger mousedown으로 포커스 되지 않는 현상 수정 ([#320](https://github.com/wanteddev/wds/issues/320)) ([b8e4d0a](https://github.com/wanteddev/wds/commit/b8e4d0a4ac89efd02d1502a81540da9683287da4))

### Features

- **wds:** button loading시 cursor wait으로 변경 ([#323](https://github.com/wanteddev/wds/issues/323)) ([a36de1f](https://github.com/wanteddev/wds/commit/a36de1f5c33f9cf310a2c608d983888da8f1b159))
- **wds:** card sub caption 대응 및 미세 간격 조정 ([#319](https://github.com/wanteddev/wds/issues/319)) ([28f6197](https://github.com/wanteddev/wds/commit/28f619782be34290cbf52c821238022953c5e783))
- **wds:** date picker 키보드 접근성 개선 ([#324](https://github.com/wanteddev/wds/issues/324)) ([f6622ee](https://github.com/wanteddev/wds/commit/f6622eeffc7a9287a1826c9f0faf56b5dee0f0fb))
- **wds:** modal animation important 처리 제거 및 visibility hidden 반응형 버그 수정 ([#322](https://github.com/wanteddev/wds/issues/322)) ([16e0b42](https://github.com/wanteddev/wds/commit/16e0b420afc60dbfdaf9798c8471f436f9afebc0))
- **wds:** toast, snackbar에 semantic duration 추가 ([#318](https://github.com/wanteddev/wds/issues/318)) ([82cebd7](https://github.com/wanteddev/wds/commit/82cebd723217b9b7141fb7db5693405e64f0f07d))
- **wds:** tooltip click mode 추가 및 popper referenceHiddenOffset 옵션 추가 ([#321](https://github.com/wanteddev/wds/issues/321)) ([923edc5](https://github.com/wanteddev/wds/commit/923edc5a612455660f58b8c2083a9ca182f0cf9a))

# [2.0.0](https://github.com/wanteddev/wds/compare/v2.0.0-alpha.3...v2.0.0) (2025-04-30)

### Features

- **wds:** card 컴포넌트 간격 조정 ([#314](https://github.com/wanteddev/wds/issues/314)) ([4c039b6](https://github.com/wanteddev/wds/commit/4c039b6e5e2f619653175fda89be53e226795325))
- **wds:** card-thumbnail, card-thumbnail-skeleton ratio 커스텀 기능 추가 ([#315](https://github.com/wanteddev/wds/issues/315)) ([369cb20](https://github.com/wanteddev/wds/commit/369cb204ade7227783d2ee99732559b0b203f5fc))
- **wds:** modal 높이가 작은 디바이스에서 사이즈 대응 및 기본 사이즈 변경 ([#317](https://github.com/wanteddev/wds/issues/317)) ([400cbb7](https://github.com/wanteddev/wds/commit/400cbb7b45936ee9a2cf473e145c8463620a76ba))
- **wds:** tooltip group 컴포넌트 추가 ([#316](https://github.com/wanteddev/wds/issues/316)) ([0343268](https://github.com/wanteddev/wds/commit/0343268135974011854fb997d4cdd9352f0a2036))

# [2.0.0-alpha.3](https://github.com/wanteddev/wds/compare/v2.0.0-alpha.2...v2.0.0-alpha.3) (2025-04-25)

### Bug Fixes

- **wds-codemod:** JSXExpressionContainer -> Literal 구조로 되어있는 코드 마이그레이션 대응 ([#312](https://github.com/wanteddev/wds/issues/312)) ([15320af](https://github.com/wanteddev/wds/commit/15320af5a5cb719e092de00e3f6a6d8d2f62f177))

### Features

- **wds,wds-icon:** icon figma sync and new code connect publish ([#311](https://github.com/wanteddev/wds/issues/311)) ([c7c7b4f](https://github.com/wanteddev/wds/commit/c7c7b4fa0e225e97d4b2fc8ac14d2fa0ca7e1985))
- **wds:** floading action 컴포넌트 제거 ([#306](https://github.com/wanteddev/wds/issues/306)) ([eb9eb8c](https://github.com/wanteddev/wds/commit/eb9eb8cf56a5f66ffa8bc17a92bc9817f4e74aab))
- **wds:** input cursor 색상 변경 ([#304](https://github.com/wanteddev/wds/issues/304)) ([26c50e3](https://github.com/wanteddev/wds/commit/26c50e3ae9c229bd0b454cc7ef775da36bae8012))
- **wds:** typography rem 단위로 변경 ([#305](https://github.com/wanteddev/wds/issues/305)) ([1ecc869](https://github.com/wanteddev/wds/commit/1ecc869a66d86ce3de2f106c459a6ea6e870c5b8))
- 일부 RSC 환경에서 use client 붙이지 않아도 사용 가능하도록 개선 ([#307](https://github.com/wanteddev/wds/issues/307)) ([9f89c86](https://github.com/wanteddev/wds/commit/9f89c86d45b3182345b710592cf36d0b2ef37c90))

# [2.0.0-alpha.2](https://github.com/wanteddev/wds/compare/v2.0.0-alpha.1...v2.0.0-alpha.2) (2025-04-04)

### Bug Fixes

- **wds-codemod:** 불필요한 코드 제거 및 누락된 마이그레이션 코드 추가 ([#302](https://github.com/wanteddev/wds/issues/302)) ([15725b6](https://github.com/wanteddev/wds/commit/15725b64e340ec8be13304c8426b6e03b52af63c))
- **wds-icon:** 누락된 icon symbol export 추가 ([#301](https://github.com/wanteddev/wds/issues/301)) ([e4faacb](https://github.com/wanteddev/wds/commit/e4faacb1cd6e2a25504944bdc2ec368ee404b593))

### Features

- **wds:** select radio 에서 클릭시 콘텐츠 닫히게 작업 필요 ([#303](https://github.com/wanteddev/wds/issues/303)) ([1bbc41b](https://github.com/wanteddev/wds/commit/1bbc41b93ebd00622b132cb913b48c3b7a9cbe8c))

# [2.0.0-alpha.1](https://github.com/wanteddev/wds/compare/v2.0.0-alpha.0...v2.0.0-alpha.1) (2025-03-31)

### Bug Fixes

- **wds-codemod:** cli 내보내기 파일 수정 ([#300](https://github.com/wanteddev/wds/issues/300)) ([a6745b9](https://github.com/wanteddev/wds/commit/a6745b9e6ccd7802f2ad9eb565ecc8d310c11006))

# 2.0.0-alpha.0 (2025-03-31)

### Bug Fixes

- **wds-codemod:** option padding 마이그레이션 누락 수정 ([d15b492](https://github.com/wanteddev/wds/commit/d15b492f842e6f7a0c108b7a9d7a0052daeccc98))
- **wds:** menu, select에 shadow가 올바르게 적용되지 않음, wrapperProps 추가 ([#279](https://github.com/wanteddev/wds/issues/279)) ([dd1a234](https://github.com/wanteddev/wds/commit/dd1a2344a8b0e106a198b13f5d86d17156d28264))
- **wds:** category 컴포넌트 잘못된 조건 수정 ([#278](https://github.com/wanteddev/wds/issues/278)) ([ceaf3b7](https://github.com/wanteddev/wds/commit/ceaf3b7790fdcfa508b9300a5fe15f91122e9b65))
- **wds:** empty state text sx 속성 지원 ([11f025d](https://github.com/wanteddev/wds/commit/11f025d0f06b649674861da6ea37345c294e172f))
- **wds,wds-icon:** icon figma sync and new code connect publish ([#295](https://github.com/wanteddev/wds/issues/295)) ([1266163](https://github.com/wanteddev/wds/commit/1266163df3b282ae9c72514cc3d4ec2bf46ad20d))
- palette atomic, semantic 분리 및 accent 마이그레이션 ([#291](https://github.com/wanteddev/wds/issues/291)) ([8df5042](https://github.com/wanteddev/wds/commit/8df504231c26ef7ce5f9f5d1ef67a290176c2e11))
- **wds,wds-codemod:** section header leading content -> heading content 명칭 변경 ([#292](https://github.com/wanteddev/wds/issues/292)) ([0f126fe](https://github.com/wanteddev/wds/commit/0f126fed359954ebf7b6027345ace41cfcefdff4))
- **wds,wds-codemod:** toast 디자인 업데이트 및 snackbar, toast 개선 ([#285](https://github.com/wanteddev/wds/issues/285)) ([612eadf](https://github.com/wanteddev/wds/commit/612eadf1f0be1964331fea1f51bd9490d090327c))
- **wds,wds-codemod:** size 네이밍 컨벤션 통일화 ([#297](https://github.com/wanteddev/wds/issues/297)) ([7dcad17](https://github.com/wanteddev/wds/commit/7dcad176a0e6dca979abd5aff1b2411c026c662b))
- **wds,wds-icon:** icon figma sync and new code connect publish ([#290](https://github.com/wanteddev/wds/issues/290)) ([aa23da](https://github.com/wanteddev/wds/commit/aa23dabe47367742a7f751dc288516b7ef59f064))
- **wds,wds-codemod:** left, rightContent -> leading, trailingContent ([#284](https://github.com/wanteddev/wds/issues/284)) ([891ea0](https://github.com/wanteddev/wds/commit/891ea06cd68f1d80282160ca95b94f002beff62d))
- **wds,wds-codemod:** avatar variant명 변경 및 push badge 구조 변경 ([#282](https://github.com/wanteddev/wds/issues/282)) ([b42b8e](https://github.com/wanteddev/wds/commit/b42b8eef17e4bfd284f392578ba3a1d3a359cad2))
- **wds,wds-codemod:** menu bottom -> menu action area 변경 ([#281](https://github.com/wanteddev/wds/issues/281)) ([f1e52a](https://github.com/wanteddev/wds/commit/f1e52a5180424b052160bf18a01de8368852df93))
- **wds,wds-codemod:** action area sticky 옵션 네이밍 변경 ([#272](https://github.com/wanteddev/wds/issues/272)) ([404f6c](https://github.com/wanteddev/wds/commit/404f6c99a529ac5c9989c0eca6b681675e200f24))
- **wds,wds-codemod:** heading -> title 명칭 변경 ([#270](https://github.com/wanteddev/wds/issues/270)) ([243c4c](https://github.com/wanteddev/wds/commit/243c4cf05831e927ba6fd3217dfb494cb021445e))
- **wds,wds-codemod:** input -> field 네이밍 변경 ([#269](https://github.com/wanteddev/wds/issues/269)) ([e01662](https://github.com/wanteddev/wds/commit/e01662da4a5f74163f33439c962817c875ecb556))
- **wds,wds-codemod:** modal size huge 제거, fixed 옵션 resize로 분리 ([#268](https://github.com/wanteddev/wds/issues/268)) ([55c199](https://github.com/wanteddev/wds/commit/55c1995c4b61c34ec5f98c6ca46f8ba6ae7b424d))
- **wds,wds-codemod:** action area priority -> variant, variant -> extra ([#266](https://github.com/wanteddev/wds/issues/266)) ([577814](https://github.com/wanteddev/wds/commit/577814acd77ca8bd58195eb3a8d3f689093f5ebe))
- **wds:** accordion disableAnimation 인터페이스 추가, rotate props 추가 ([#260](https://github.com/wanteddev/wds/issues/260)) ([3d5419](https://github.com/wanteddev/wds/commit/3d54198ad36c7770934ed3cf8eb6db54d63f9161))
- **wds,wds-codemod:** vertical-padding, horizontal-padding 옵션 네이밍 변경 ([#259](https://github.com/wanteddev/wds/issues/259)) ([749f02](https://github.com/wanteddev/wds/commit/749f0200efd756d0dba83f5e52747cb861c76887))
- **wds,wds-codemod:** play-icon-badge 명칭 변경 ([#263](https://github.com/wanteddev/wds/issues/263)) ([28ae20](https://github.com/wanteddev/wds/commit/28ae20528c12c2094652296d3aaf483eb0ec73f4))
- **wds-codemod:** 캐시가 있을 때 codemod 빌드가 올바르게 되지 않는 현상 ([#254](https://github.com/wanteddev/wds/issues/254)) ([3205a4](https://github.com/wanteddev/wds/commit/3205a485a7f9a152b1bb510a40160ed52f64f162))
- **wds,wds-codemod:** nested-checkbox 컴포넌트 명 변경 ([#253](https://github.com/wanteddev/wds/issues/253)) ([934dfc](https://github.com/wanteddev/wds/commit/934dfc4f56143b3fc4fa74633907883a22ab6448))
- **wds,wds-codemod:** typography variant kebab-case 변경 ([#249](https://github.com/wanteddev/wds/issues/249)) ([e44bfa](https://github.com/wanteddev/wds/commit/e44bfa50a8017b0b5c010f2e211f93ba9a1a24b4))
- **wds:** reset 버튼 pointerdown -> click으로 변경 ([91945e](https://github.com/wanteddev/wds/commit/91945e423891fa8e8e79fd6ab428e495288939c8))

### Features

- palette atomic, semantic 분리 및 accent 마이그레이션 ([#291](https://github.com/wanteddev/wds/issues/291)) ([8df5042](https://github.com/wanteddev/wds/commit/8df504231c26ef7ce5f9f5d1ef67a290176c2e11))
- **wds,wds-codemod:** section header leading content -> heading content 명칭 변경 ([#292](https://github.com/wanteddev/wds/issues/292)) ([0f126fe](https://github.com/wanteddev/wds/commit/0f126fed359954ebf7b6027345ace41cfcefdff4))
- **wds,wds-codemod:** toast 디자인 업데이트 및 snackbar, toast 개선 ([#285](https://github.com/wanteddev/wds/issues/285)) ([612eadf](https://github.com/wanteddev/wds/commit/612eadf1f0be1964331fea1f51bd9490d090327c))
- **wds,wds-codemod:** size 네이밍 컨벤션 통일화 ([#297](https://github.com/wanteddev/wds/issues/297)) ([7dcad17](https://github.com/wanteddev/wds/commit/7dcad176a0e6dca979abd5aff1b2411c026c662b))
- **wds,wds-icon:** icon figma sync and new code connect publish ([#290](https://github.com/wanteddev/wds/issues/290)) ([aa23dab](https://github.com/wanteddev/wds/commit/aa23dabe47367742a7f751dc288516b7ef59f064))
- **wds,wds-codemod:** left, rightContent -> leading, trailingContent ([#284](https://github.com/wanteddev/wds/issues/284)) ([891ea06](https://github.com/wanteddev/wds/commit/891ea06cd68f1d80282160ca95b94f002beff62d))
- **wds,wds-codemod:** avatar variant명 변경 및 push badge 구조 변경 ([#282](https://github.com/wanteddev/wds/issues/282)) ([b42b8e](https://github.com/wanteddev/wds/commit/b42b8eef17e4bfd284f392578ba3a1d3a359cad2))
- **wds,wds-codemod:** menu bottom -> menu action area 변경 ([#281](https://github.com/wanteddev/wds/issues/281)) ([f1e52a5](https://github.com/wanteddev/wds/commit/f1e52a5180424b052160bf18a01de8368852df93))
- **wds,wds-codemod:** action area sticky 옵션 네이밍 변경 ([#272](https://github.com/wanteddev/wds/issues/272)) ([404f6c9](https://github.com/wanteddev/wds/commit/404f6c99a529ac5c9989c0eca6b681675e200f24))
- **wds,wds-codemod:** heading -> title 명칭 변경 ([#270](https://github.com/wanteddev/wds/issues/270)) ([243c4cf](https://github.com/wanteddev/wds/commit/243c4cf05831e927ba6fd3217dfb494cb021445e))
- **wds,wds-codemod:** input -> field 네이밍 변경 ([#269](https://github.com/wanteddev/wds/issues/269)) ([e01662d](https://github.com/wanteddev/wds/commit/e01662da4a5f74163f33439c962817c875ecb556))
- **wds,wds-codemod:** modal size huge 제거, fixed 옵션 resize로 분리 ([#268](https://github.com/wanteddev/wds/issues/268)) ([55c1995](https://github.com/wanteddev/wds/commit/55c1995c4b61c34ec5f98c6ca46f8ba6ae7b424d))
- **wds,wds-codemod:** action area priority -> variant, variant -> extra ([#266](https://github.com/wanteddev/wds/issues/266)) ([577814a](https://github.com/wanteddev/wds/commit/577814acd77ca8bd58195eb3a8d3f689093f5ebe))
- **wds:** accordion disableAnimation 인터페이스 추가, rotate props 추가 ([#260](https://github.com/wanteddev/wds/issues/260)) ([3d54198](https://github.com/wanteddev/wds/commit/3d54198ad36c7770934ed3cf8eb6db54d63f9161))
- **wds,wds-codemod:** vertical-padding, horizontal-padding 옵션 네이밍 변경 ([#259](https://github.com/wanteddev/wds/issues/259)) ([749f020](https://github.com/wanteddev/wds/commit/749f0200efd756d0dba83f5e52747cb861c76887))
- **wds,wds-codemod:** play-icon-badge 명칭 변경 ([#263](https://github.com/wanteddev/wds/issues/263)) ([28ae205](https://github.com/wanteddev/wds/commit/28ae20528c12c2094652296d3aaf483eb0ec73f4))
- **wds,wds-codemod:** nested-checkbox 컴포넌트 명 변경 ([#253](https://github.com/wanteddev/wds/issues/253)) ([934dfc4](https://github.com/wanteddev/wds/commit/934dfc4f56143b3fc4fa74633907883a22ab6448))
- **wds,wds-codemod:** typography variant kebab-case 변경 ([#249](https://github.com/wanteddev/wds/issues/249)) ([e44bfa5](https://github.com/wanteddev/wds/commit/e44bfa50a8017b0b5c010f2e211f93ba9a1a24b4))
