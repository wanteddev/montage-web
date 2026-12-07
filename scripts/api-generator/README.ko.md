# `@montage-ui/api-generator`

[English](./README.md) | [한국어](./README.ko.md)

소스 코드와 문서에서 API 데이터를 뽑아 JSON으로 쓰는 내부 스크립트입니다.

## Scripts

| 스크립트               | 진입점                  | 출력                                    | 실행 시점                              |
| ---------------------- | ----------------------- | --------------------------------------- | -------------------------------------- |
| `build`                | `src/index.ts`          | `docs/generated/api.json`, `icons.json` | `pnpm build:api`, docs의 `dev`·`build` |
| `build:manifest`       | `src/manifest/index.ts` | `packages/core/dist/manifest/`          | `@montage-ui/core` 빌드의 마지막       |
| `build:icon-manifest`  | `src/manifest/icons.ts` | `packages/icon/dist/manifest/`          | `@montage-ui/icon` 빌드의 마지막       |
| `build:brand-manifest` | `src/manifest/brand.ts` | `packages/brand/dist/manifest/`         | `@montage-ui/brand` 빌드의 마지막      |
| `build:dummy-manifest` | `src/manifest/dummy.ts` | `packages/dummy/dist/manifest/`         | `@montage-ui/dummy` 빌드의 마지막      |

`docs/generated/`는 git에 올리지 않습니다. 매니페스트는 각 패키지의 `dist`에 포함되어 npm으로 배포됩니다.

## Flow

스크립트마다 입력과 출력이 따로 있습니다.

### `build`

```mermaid
flowchart LR
  core["core·engine 소스"] --> build(["build"])
  icon["icon 소스"] --> build
  build --> api["docs/generated/api.json"] --> props["문서 사이트의 PropsTable"]
  build --> icons["docs/generated/icons.json"] --> list["문서 사이트의 아이콘 목록"]
```

### `build:manifest`

```mermaid
flowchart LR
  core["core·engine 소스<br/>props 타입"] --> manifest(["build:manifest"])
  guides["컴포넌트 가이드<br/>web.mdx, design.mdx"] --> manifest
  utils["훅·유틸리티 가이드<br/>*.mdx"] --> manifest
  theme["theme 소스<br/>토큰 값"] --> manifest
  colors["semantic-colors.json<br/>색상 그룹 설명"] --> manifest
  agentGuides["에이전트 가이드<br/>docs/data/agent-guides/*.md"] --> manifest
  manifest --> out["packages/core/dist/manifest"]
```

### `build:icon-manifest`, `build:brand-manifest`, `build:dummy-manifest`

```mermaid
flowchart LR
  icon["icon 소스<br/>Figma에서 동기화한 JSDoc"] --> iconManifest(["build:icon-manifest"]) --> iconOut["packages/icon/dist/manifest"]
  brand["brand 소스<br/>props 타입, JSDoc"] --> brandManifest(["build:brand-manifest"]) --> brandOut["packages/brand/dist/manifest"]
  dummy["dummy 소스<br/>props 타입, JSDoc"] --> dummyManifest(["build:dummy-manifest"]) --> dummyOut["packages/dummy/dist/manifest"]
```

### 매니페스트 사용처

```mermaid
flowchart LR
  manifests["core, icon, brand, dummy의<br/>dist/manifest"] -- "npm 배포 후<br/>node_modules에서 읽음" --> cli["@montage-ui/cli"]
  manifests -- "빌드할 때<br/>하나로 묶어 포함" --> mcp["Montage MCP 서버"]
```

MCP 서버의 묶기는 `internal/montage-mcp/scripts/bundle-manifest.mjs`가 합니다.

## 매니페스트 구조

네 패키지 모두 `dist/manifest/index.json`에서 시작합니다. `index.json`에는 목록이 있고, 상세 내용은 옆의 파일에 있습니다.

| 패키지              | `index.json`                             | 상세 파일                                                                           |
| ------------------- | ---------------------------------------- | ----------------------------------------------------------------------------------- |
| `@montage-ui/core`  | 컴포넌트, 훅, 유틸리티, 토큰 그룹 목록   | `components/<slug>.json`, `utilities/<slug>.json`, `tokens.json`, `docs/<topic>.md` |
| `@montage-ui/icon`  | 아이콘 목록 (이름, 스타일)               | `icons.json` (용도, 키워드)                                                         |
| `@montage-ui/brand` | 브랜드 에셋 목록 (이름, 설명)            | `assets/<slug>.json` (props, 가이드라인, 예제)                                      |
| `@montage-ui/dummy` | 더미 레이아웃 컴포넌트 목록 (이름, 설명) | `components/<slug>.json` (props, 가이드라인, 예제)                                  |

아이콘은 검색할 때 전체 키워드를 한 번에 읽으므로 상세를 파일 하나에 둡니다.

## 소스 구조

| 파일                                 | 역할                                                                                                |
| ------------------------------------ | --------------------------------------------------------------------------------------------------- |
| `src/parser.ts`                      | tsconfig로 ts-morph 프로젝트를 열고 export된 컴포넌트를 찾음                                        |
| `src/extractor.ts`                   | 컴포넌트의 props, 기본값, JSDoc 설명 추출                                                           |
| `src/resolver.ts`                    | 타입을 문서에 쓸 문자열로 변환                                                                      |
| `src/component-api.ts`               | core와 engine의 컴포넌트 API 수집. `build`와 `build:manifest`가 공유                                |
| `src/icons.ts`                       | icon 패키지의 export와 JSDoc 수집. `build`와 `build:icon-manifest`가 공유                           |
| `src/manifest/mdx.ts`                | 가이드 mdx를 섹션과 예제로 분리                                                                     |
| `src/manifest/tokens.ts`             | theme 값을 토큰 그룹으로 정리하고 CSS 변수 이름 계산                                                |
| `src/manifest/component-doc.ts`      | 컴포넌트의 JSDoc을 설명, 가이드라인, 예제로 분리                                                    |
| `src/manifest/documented-package.ts` | JSDoc으로 문서화한 패키지의 매니페스트 작성. `build:brand-manifest`와 `build:dummy-manifest`가 공유 |

매니페스트 타입은 [`packages/cli/src/manifest/types.ts`](../../packages/cli/src/manifest/types.ts)에 있습니다. 생성기와 CLI가 같은 타입을 씁니다.

## 매니페스트에 들어가는 내용 수정하기

| 바꾸려는 내용                                                | 수정할 곳                                                                               |
| ------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| 컴포넌트 props와 설명                                        | `packages/core/src/components/<slug>/types.ts`                                          |
| 컴포넌트 가이드와 예제                                       | `docs/data/components/<category>/<slug>/web.mdx`                                        |
| 컴포넌트 검색 키워드                                         | `docs/data/components/<category>/<slug>/web.mdx` frontmatter의 `keywords` (쉼표로 구분) |
| 훅·유틸리티 가이드                                           | `docs/data/utilities/web-utilities/<slug>.mdx`                                          |
| 시맨틱 색상 그룹의 용도 설명                                 | `docs/data/foundations/semantic-colors.json`                                            |
| 아이콘 설명, 키워드, 스타일                                  | Figma (아이콘 동기화가 소스의 JSDoc을 덮어씀)                                           |
| 브랜드 에셋 설명과 사용 규칙                                 | `packages/brand/src/components/<slug>/index.tsx`의 JSDoc                                |
| 더미 컴포넌트 설명과 사용 규칙                               | `packages/dummy/src/components/<slug>/index.tsx`의 JSDoc                                |
| `montage docs <topic>`으로 읽는 가이드                       | `docs/data/agent-guides/<topic>.md` (frontmatter의 `description` 필수)                  |
| 에이전트 문서, 플러그인 스킬, MCP 가이드라인에 들어가는 규칙 | `docs/data/agent-guides/rules.md` (`- `로 시작하는 줄 하나가 규칙 하나)                 |

### 브랜드·더미 컴포넌트의 JSDoc 형식

````tsx
/**
 * 첫 문단이 설명입니다.
 *
 * @remarks
 * - 사용 규칙 한 줄이 가이드라인 하나입니다.
 * - 여러 줄에 걸쳐 써도 한 항목으로 합쳐집니다.
 *
 * @example
 * ```tsx
 * <LogoWanted aria-label="Wanted Logo" />
 * ```
 */
const LogoWanted = forwardRef(/* … */);
````

설명이나 `@remarks`가 없으면 해당 패키지의 빌드가 실패합니다.

## 실행

```sh
pnpm build:api                                              # docs/generated
pnpm --filter @montage-ui/api-generator run build:manifest  # core 빌드 후
pnpm vitest run scripts/api-generator                       # 테스트
```

`build:manifest`는 `packages/core/dist/manifest`를 지우고 다시 씁니다. core의 `dist`가 있어야 하므로 core 빌드 뒤에 실행합니다.
