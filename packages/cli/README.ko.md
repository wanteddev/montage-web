# `@montage-ui/cli`

[English](./README.md) | [한국어](./README.ko.md)

터미널에서 Montage의 컴포넌트, 훅, 토큰, 아이콘, 브랜드 에셋을 조회하는 CLI입니다. 프로젝트에 설치된 `@montage-ui/*` 패키지의 매니페스트를 읽으므로 출력이 설치된 버전과 일치합니다.

## 설치

프로젝트에 설치하거나, 컴퓨터에 한 번 설치하거나, 둘 다 할 수 있습니다. 둘 다 설치하는 구성을 권장합니다.

| 방식          | 설치 명령                     | 알맞은 경우                                                           |
| ------------- | ----------------------------- | --------------------------------------------------------------------- |
| 프로젝트 설치 | `pnpm add -D @montage-ui/cli` | 팀원과 CI가 같은 버전을 쓰고, `init`이 쓴 명령이 누구에게나 실행됨    |
| 전역 설치     | `npm i -g @montage-ui/cli`    | 어느 폴더에서나 `montage`로 실행. CLI를 설치하지 않은 프로젝트도 조회 |

### 프로젝트 설치

`@montage-ui/core`와 같은 버전으로 설치합니다.

```sh
pnpm add -D @montage-ui/cli
```

패키지 매니저로 실행합니다.

| 패키지 매니저 | 명령                  |
| ------------- | --------------------- |
| pnpm          | `pnpm exec montage`   |
| yarn          | `yarn montage`        |
| npm           | `npx @montage-ui/cli` |

> **주의:** `npx montage`는 실행하지 마세요. npm 레지스트리의 `montage`는 다른 패키지이며, 이 CLI가 프로젝트에 설치되어 있지 않으면 npx가 그 패키지를 내려받습니다.

CLI가 출력하는 명령과 `init`이 작성하는 안내에는 프로젝트에 맞는 형태가 이미 들어 있습니다.

### 전역 설치

```sh
npm i -g @montage-ui/cli
montage --version
```

- 프로젝트가 자체 CLI를 설치했으면 전역 `montage`는 그 프로젝트의 CLI를 대신 실행합니다. 전역 설치가 프로젝트의 버전을 바꾸지 않습니다.
- 프로젝트에 CLI가 없으면 전역 CLI가 그 프로젝트에 설치된 `@montage-ui/core`를 읽습니다. core가 전역 CLI보다 새 버전이면 `ERR_MANIFEST_NOT_FOUND`가 나므로 전역 CLI를 올립니다.
- `init`은 전역으로 실행해도 `AGENTS.md`에 프로젝트의 실행 명령(`pnpm exec montage` 또는 `pnpm dlx @montage-ui/cli@<버전>`)을 씁니다. 이 파일은 저장소로 공유되고, 팀원에게 전역 설치가 없을 수 있기 때문입니다.
- 프로젝트 밖에서는 `login`, `logout`, `whoami`, `doctor`만 동작합니다. 조회 명령은 `--cwd <프로젝트>`를 지정합니다.

> **주의:** ImageMagick도 `montage`라는 실행 파일을 설치합니다(Homebrew의 경우 `/opt/homebrew/bin/montage`). 둘 다 설치된 컴퓨터에서는 `PATH`에서 앞선 쪽이 실행됩니다. `montage --version`이 CLI 버전이 아니라 ImageMagick을 출력하면 프로젝트 설치의 명령을 사용하세요.

### package.json scripts에 등록

프로젝트에 설치했다면 `scripts`에 등록해 두면 패키지 매니저와 무관하게 같은 이름으로 실행할 수 있습니다. script는 프로젝트의 `node_modules/.bin`을 먼저 찾으므로 npm의 다른 `montage` 패키지나 ImageMagick과 겹치지 않습니다.

```json
{
  "scripts": {
    "montage": "montage"
  }
}
```

| 패키지 매니저 | 명령                                  |
| ------------- | ------------------------------------- |
| pnpm          | `pnpm montage component Button`       |
| yarn          | `yarn montage component Button`       |
| npm           | `npm run montage -- component Button` |

- npm은 `--` 뒤에 인자를 적습니다.
- `npm run`은 출력 앞에 실행 정보를 덧붙입니다. `--json` 출력을 파싱할 때는 `npm run --silent montage -- component Button --json`처럼 `--silent`를 붙입니다. pnpm은 `pnpm --silent montage …`입니다.
- `init`이 작성하는 안내는 script가 아니라 패키지 매니저의 실행 명령을 씁니다. script는 사람이 입력할 때 쓰는 단축 명령입니다.

### 처음 실행하면

설치 뒤 프로젝트마다 두 가지를 한 번씩 합니다. `montage --help`의 첫 부분에도 같은 순서가 있습니다.

1. `montage login`으로 로그인합니다.
2. `montage init`으로 코딩 에이전트용 안내를 작성합니다.

`init`을 실행하지 않은 프로젝트에서 조회하면 CLI가 `init`을 실행하라는 안내를 표준 오류로 한 번 출력합니다. 프로젝트당 한 번만 나오고, `--json` 출력에는 섞이지 않습니다. 로그인 직후에도 같은 다음 단계를 알려 줍니다.

### 로그인

모든 조회에 회사 Google 계정 로그인이 필요합니다.

```sh
pnpm exec montage login    # 브라우저가 열리며 URL도 함께 출력
pnpm exec montage whoami
pnpm exec montage logout
```

- 세션은 `~/.config/montage/credentials.json`에 소유자만 읽을 수 있는 권한으로 저장되며 자동으로 갱신됩니다.
- 로그인된 세션은 오프라인에서도 동작합니다.
- Montage MCP 서버와 같은 OAuth 서버로 로그인합니다. 다른 서버를 쓰려면 `MONTAGE_AUTH_URL`을 지정합니다.

### 에이전트 문서 설정

`init`을 한 번 실행합니다. `AGENTS.md`에 코딩 에이전트용 Montage 안내를 작성합니다. `CLAUDE.md`가 있고 `AGENTS.md`를 언급하지 않으면 `CLAUDE.md`에도 작성합니다.

```sh
pnpm exec montage init
```

- `@montage-ui/core`를 업그레이드한 뒤 다시 실행합니다. Montage 블록만 교체됩니다.
- 모노레포에서는 상위 폴더(저장소 루트까지)에 블록이 있으면 `init`이 그 블록을 갱신합니다. 루트에서 한 번 실행하거나, 패키지에서 실행해 그 패키지에 블록을 둡니다.
- `montage init --check`는 안내가 없거나 오래되었으면 종료 코드 1로 끝납니다. 로그인 없이 실행되므로 CI에서 사용할 수 있습니다.

### Claude Code 플러그인 (beta)

[`montage` 플러그인](../../.claude-plugin/montage/README.ko.md)은 이 CLI와 함께 동작합니다. 플러그인의 스킬은 Claude Code가 UI를 만들거나 수정할 때 CLI로 Montage를 조회하게 합니다.

```bash
/plugin marketplace add wanteddev/montage-web
```

```bash
/plugin install montage@montage-web
```

- 스킬에는 컴포넌트 문서가 없습니다. `init`이 작성한 블록을 따르고, 답은 모두 CLI에서 나옵니다.
- 블록이 없는 프로젝트에서는 스킬이 먼저 묻고, CLI를 core와 같은 버전의 devDependency로 추가한 뒤 `init`을 실행합니다.
- 스킬은 `login`을 실행하지 않습니다. 로그인은 위 방법대로 직접 합니다.

## 명령

```sh
montage component --list                 # 전체 컴포넌트를 카테고리별로
montage component --list --category actions
montage component Button                 # props, 가이드 섹션 제목, 예제 하나
montage component Modal --detail full    # 모든 서브 컴포넌트와 가이드 섹션, 예제
montage component ModalContent           # 서브 컴포넌트는 상위 컴포넌트로 조회
montage component Switch --section controlled   # 가이드 섹션 하나와 그 예제
montage utility --list                   # 훅과 스타일 유틸리티
montage utility useThemeControl          # respondTo는 Media 가이드로 조회
montage token                            # 토큰 사용법과 시맨틱 색상 역할 목록
montage token foreground.neutral         # 경로 아래의 값 (테마 경로, CSS 변수, 라이트·다크)
montage token atomic.blue radius         # 여러 경로를 한 번에
montage icon 삭제                        # 뜻으로 아이콘 검색 (한글·영문), import 문 포함
montage icon bookmark solid              # 모든 단어가 일치해야 함 (solid / outlined로 스타일 지정)
montage icon --list                      # 전체 아이콘 이름
montage brand                            # 원티드 로고, props와 사용 규칙 (심볼만 필요하면 montage icon symbol)
montage search "bottom sheet"            # 용도로 컴포넌트·훅·유틸리티·색상 역할·아이콘·가이드 검색
montage dummy                            # 데모·프리뷰용 NavBar, Footer, BottomTabBar
montage docs                             # 주제별 가이드 목록
montage docs layout                      # 페이지 골격, 레이아웃 컴포넌트, 간격, 반응형
montage docs getting-started             # 새 프로젝트의 설치와 설정 방법
montage init [--file <path>...] [--check]
montage doctor                           # 설치 상태 점검 (아래 참고)
```

| 옵션             | 의미                                                       |
| ---------------- | ---------------------------------------------------------- |
| `--json`         | 구조화된 출력 (아래 참고)                                  |
| `--detail <lvl>` | `brief`(기본) 또는 `full`                                  |
| `--section <t>`  | 제목에 `<t>`가 들어간 가이드 섹션만 출력                   |
| `--cwd <dir>`    | `@montage-ui/core`를 읽을 프로젝트. 기본값은 현재 디렉터리 |

## Doctor

`montage doctor`는 설치 상태를 점검하고 문제마다 해결 방법을 출력합니다. 로그인 없이 실행됩니다.

| 점검              | 결과 | 조건                                                                                            |
| ----------------- | ---- | ----------------------------------------------------------------------------------------------- |
| `core`            | fail | `@montage-ui/core`가 설치되지 않음                                                              |
| `manifest`        | fail | 설치된 core에 매니페스트가 없거나(4.5.0 미만) CLI가 읽지 못하는 새 스키마임                     |
| `manifest`        | warn | 매니페스트가 패키지와 다른 버전 기준으로 작성됨                                                 |
| `versions`        | fail | `engine`, `theme`, `icon`, `brand`, `nextjs`, `lottie`, `dummy` 중 core와 버전이 다른 것이 있음 |
| `cli`             | warn | CLI가 프로젝트 의존성이 아니거나, bin이 연결되지 않았거나, core와 버전이 다름                   |
| `package-manager` | warn | 여러 패키지 매니저의 lockfile이 함께 있음                                                       |
| `agent-docs`      | warn | Montage 블록이 없거나, 불완전하거나, 지금 `init`이 작성할 내용과 다름                           |
| `login`           | warn | 로그인하지 않음                                                                                 |

fail이 하나라도 있으면 종료 코드 1로 끝납니다. warn은 종료 코드를 바꾸지 않습니다.

## JSON 출력

모든 명령에 `--json`을 붙일 수 있습니다.

```jsonc
// 성공
{ "apiVersion": 1, "type": "component", "data": { … }, "meta": { "cli": "4.4.0" } }
// 실패, 종료 코드 1
{ "apiVersion": 1, "error": { "code": "ERR_UNKNOWN_COMPONENT", "message": "…", "suggestions": ["Button"] } }
```

오류 코드는 이름을 바꾸거나 재사용하지 않습니다.

| 코드                          | 발생 조건                                                           |
| ----------------------------- | ------------------------------------------------------------------- |
| `ERR_USAGE`                   | 플래그나 인자가 없거나 잘못됨                                       |
| `ERR_UNKNOWN_COMMAND`         | 없는 명령                                                           |
| `ERR_CORE_NOT_FOUND`          | 프로젝트에 `@montage-ui/core`가 설치되지 않음                       |
| `ERR_MANIFEST_NOT_FOUND`      | 설치된 core가 매니페스트 도입 이전 버전이거나 CLI보다 새 버전       |
| `ERR_UNKNOWN_COMPONENT`       | 그 이름의 컴포넌트나 서브 컴포넌트가 없음                           |
| `ERR_UNKNOWN_UTILITY`         | 그 이름의 훅이나 유틸리티가 없음                                    |
| `ERR_UNKNOWN_SECTION`         | `--section`에 맞는 제목이 없음. `suggestions`에 제목 목록이 담김    |
| `ERR_UNKNOWN_DOC`             | 그 주제의 문서가 없음. `suggestions`에 주제 목록이 담김             |
| `ERR_UNKNOWN_TOKEN`           | 맞는 토큰이나 그룹이 없음. `suggestions`에 가까운 그룹이 담김       |
| `ERR_ICON_PACKAGE_NOT_FOUND`  | `@montage-ui/icon`이 설치되지 않은 곳에서 `montage icon`을 실행함   |
| `ERR_DUMMY_PACKAGE_NOT_FOUND` | `@montage-ui/dummy`가 설치되지 않은 곳에서 `montage dummy`를 실행함 |
| `ERR_INTERNAL`                | CLI가 읽은 파일이 손상되었거나 CLI 자체가 실패함                    |
| `ERR_BRAND_PACKAGE_NOT_FOUND` | `@montage-ui/brand`가 설치되지 않은 곳에서 `montage brand`를 실행함 |
| `ERR_AGENT_DOCS_STALE`        | `init --check`에서 안내가 없거나 오래됨                             |
| `ERR_LOGIN_REQUIRED`          | 로그인하지 않았거나 세션이 거부됨. `montage login` 실행             |
| `ERR_LOGIN_FAILED`            | 브라우저 로그인이 취소되었거나 시간 초과 또는 거부됨                |
| `ERR_AUTH_UNREACHABLE`        | `montage login`이 로그인 서버에 닿지 못함                           |

## 사용 보고

조회할 때마다 로그인한 계정으로 아래 내용을 Montage 서버에 전송합니다.

- 명령과 인자
- 성공 여부
- CLI 버전
- 결과 수 (`search`, `icon`)

별도 프로세스가 전송하므로 명령 실행이 지연되지 않습니다. 끄려면 `MONTAGE_TELEMETRY=0`을 지정합니다.

## 매니페스트

각 패키지는 `dist/manifest`에 매니페스트를 포함합니다. `index.json`에 목록이 있고, 상세 내용은 옆의 파일에 있습니다. JSON 파일은 `<package>/manifest/*.json`으로 import할 수도 있습니다. Markdown 가이드는 export하지 않으며 `montage docs <topic>`으로 읽습니다.

| 패키지              | 파일                     | 내용                                       |
| ------------------- | ------------------------ | ------------------------------------------ |
| `@montage-ui/core`  | `index.json`             | 컴포넌트, 훅, 유틸리티, 토큰 그룹 목록     |
| `@montage-ui/core`  | `components/<slug>.json` | 컴포넌트 하나의 props와 가이드             |
| `@montage-ui/core`  | `utilities/<slug>.json`  | 훅 또는 유틸리티 하나의 가이드             |
| `@montage-ui/core`  | `tokens.json`            | 모든 테마 값                               |
| `@montage-ui/icon`  | `index.json`             | 아이콘 목록                                |
| `@montage-ui/icon`  | `icons.json`             | 아이콘별 용도, 키워드, 스타일              |
| `@montage-ui/core`  | `docs/<topic>.md`        | 주제별 가이드 본문                         |
| `@montage-ui/brand` | `index.json`             | 브랜드 에셋 목록                           |
| `@montage-ui/brand` | `assets/<slug>.json`     | 브랜드 에셋 하나의 props, 가이드라인, 예제 |
| `@montage-ui/dummy` | `index.json`             | 더미 레이아웃 컴포넌트 목록                |
| `@montage-ui/dummy` | `components/<slug>.json` | 컴포넌트 하나의 props, 가이드라인, 예제    |

출처:

- props: TypeScript 소스
- 가이드: 웹 문서
- 토큰 값: `@montage-ui/theme`
- 시맨틱 색상 그룹의 용도 설명: 문서 페이지가 렌더링하는 데이터
- 아이콘 설명: Figma에서 동기화
- 브랜드·더미 설명과 가이드라인: `@montage-ui/brand`, `@montage-ui/dummy` 소스의 JSDoc
- docs 주제: `docs/data/agent-guides`

타입은 [`src/manifest/types.ts`](./src/manifest/types.ts)에 있습니다.

## 프로그래밍 API

조회 기능은 함수로도 export됩니다. Montage MCP 서버가 이 함수를 사용합니다.

```ts
import { getComponents, loadManifest, renderComponent } from '@montage-ui/cli';

const manifest = loadManifest(process.cwd());
const [answer] = getComponents(manifest, ['Button']);

console.log(renderComponent(answer, manifest.index.version, 'brief'));
```
