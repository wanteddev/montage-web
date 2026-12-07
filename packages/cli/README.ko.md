# `@montage-ui/cli`

[English](./README.md) | [한국어](./README.ko.md)

터미널에서 Montage 컴포넌트를 조회합니다. CLI는 `@montage-ui/core`가 `dist/manifest`에 함께 배포하는 컴포넌트 매니페스트를 읽기 때문에, 최신 문서 사이트가 아니라 프로젝트에 설치된 버전을 기준으로 답합니다.

사람과 코딩 에이전트가 함께 쓰도록 만들었습니다. 같은 명령이 양쪽에 같은 레퍼런스를 돌려줍니다.

## 설치

```sh
pnpm add -D @montage-ui/cli
```

회사 Google 계정으로 로그인합니다. 모든 조회에 로그인이 필요합니다.

```sh
pnpm exec montage login    # 브라우저가 열리고, URL도 함께 출력됩니다
pnpm exec montage whoami
pnpm exec montage logout
```

세션은 `~/.config/montage/credentials.json`에 본인만 읽을 수 있게 저장되고 자동으로 갱신됩니다. 로그인된 세션은 오프라인에서도 계속 동작합니다. 로그인은 Montage MCP 서버와 같은 OAuth 서버를 거치며, `MONTAGE_AUTH_URL`로 다른 서버를 지정할 수 있습니다.

그다음 `init`을 한 번 실행합니다. `AGENTS.md`에 짧은 Montage 안내를 써 넣어(`CLAUDE.md`가 있고 `AGENTS.md`를 import하지 않으면 그 파일에도), 프로젝트에서 일하는 에이전트가 props를 추측하지 않고 컴포넌트를 조회하게 합니다.

```sh
pnpm exec montage init
```

`@montage-ui/core`를 업그레이드한 뒤 다시 실행하면 자기 블록만 교체합니다. `montage init --check`는 안내가 없거나 오래됐을 때 종료 코드 1로 끝나므로 CI에 쓰기 좋습니다.

## 명령

```sh
montage component --list                 # 전체 컴포넌트를 카테고리별로
montage component --list --category actions
montage component Button                 # props, 가이드 섹션 제목, 예제 하나
montage component Modal --detail full    # 모든 서브 컴포넌트와 가이드 섹션, 예제
montage component ModalContent           # 서브 컴포넌트는 소유 컴포넌트로 해석
montage component Switch --section controlled   # 가이드 섹션 하나와 그 예제
montage utility --list                   # 훅과 스타일 유틸리티
montage utility useThemeControl          # respondTo는 Media 가이드로 해석
montage token                            # 토큰 사용법과 시맨틱 색상 역할 목록
montage token foreground.neutral         # 경로 아래의 값: 테마 경로, CSS 변수, 라이트·다크
montage token atomic.blue radius         # 여러 경로를 한 번에
montage search "bottom sheet"            # 필요로 컴포넌트·훅·유틸리티·색상 역할 찾기
montage init [--file <path>...] [--check]
```

| 옵션             | 의미                                                       |
| ---------------- | ---------------------------------------------------------- |
| `--json`         | 구조화된 출력 (아래 참고)                                  |
| `--detail <lvl>` | `brief`(기본) 또는 `full`                                  |
| `--section <t>`  | 제목에 `<t>`가 들어간 가이드 섹션만 출력                   |
| `--cwd <dir>`    | `@montage-ui/core`를 읽을 프로젝트. 기본값은 현재 디렉터리 |

## JSON 출력

모든 명령에 `--json`을 붙일 수 있습니다.

```jsonc
// 성공
{ "apiVersion": 1, "type": "component", "data": { … }, "meta": { "cli": "4.4.0" } }
// 실패, 종료 코드 1
{ "apiVersion": 1, "error": { "code": "ERR_UNKNOWN_COMPONENT", "message": "…", "suggestions": ["Button"] } }
```

오류 코드는 고정입니다. 한 번 정한 코드는 이름을 바꾸거나 다른 뜻으로 재사용하지 않습니다.

| 코드                     | 발생 조건                                                        |
| ------------------------ | ---------------------------------------------------------------- |
| `ERR_USAGE`              | 플래그나 인자가 없거나 잘못됨                                    |
| `ERR_UNKNOWN_COMMAND`    | 없는 명령                                                        |
| `ERR_CORE_NOT_FOUND`     | 프로젝트에 `@montage-ui/core`가 설치되지 않음                    |
| `ERR_MANIFEST_NOT_FOUND` | 설치된 core가 매니페스트 도입 이전 버전이거나 CLI보다 새 버전    |
| `ERR_UNKNOWN_COMPONENT`  | 그 이름의 컴포넌트나 서브 컴포넌트가 없음                        |
| `ERR_UNKNOWN_UTILITY`    | 그 이름의 훅이나 유틸리티가 없음                                 |
| `ERR_UNKNOWN_SECTION`    | `--section`에 맞는 제목이 없음. `suggestions`에 제목 목록이 담김 |
| `ERR_UNKNOWN_TOKEN`      | 맞는 토큰이나 그룹이 없음. `suggestions`에 가까운 그룹이 담김    |
| `ERR_AGENT_DOCS_STALE`   | `init --check`에서 안내가 없거나 오래됨                          |
| `ERR_LOGIN_REQUIRED`     | 로그인하지 않았거나 세션이 거부됨. `montage login` 실행          |
| `ERR_LOGIN_FAILED`       | 브라우저 로그인이 취소되었거나 시간 초과 또는 거부됨             |
| `ERR_AUTH_UNREACHABLE`   | `montage login`이 로그인 서버에 닿지 못함                        |

## 사용 보고

조회할 때마다 명령, 인자, 성공 여부, CLI 버전을 로그인한 계정 이름으로 Montage 서버에 보고합니다. 분리된 프로세스가 전송하므로 명령이 이를 기다리지 않습니다. `MONTAGE_TELEMETRY=0`으로 끌 수 있습니다.

## 매니페스트

`@montage-ui/core`는 `dist/manifest/index.json`과 함께, 컴포넌트마다 `dist/manifest/components/<slug>.json`, 훅·유틸리티마다 `dist/manifest/utilities/<slug>.json`, 모든 테마 값을 담은 `dist/manifest/tokens.json`을 배포합니다. `@montage-ui/core/manifest/*.json`으로 import할 수도 있습니다. props는 TypeScript 소스에서, 가이드는 웹 문서에서 가져옵니다. 토큰 값은 `@montage-ui/theme`에서, 시맨틱 색상 그룹의 용도 설명은 문서 페이지가 렌더링하는 것과 같은 데이터에서 가져옵니다. 타입은 [`src/manifest/types.ts`](./src/manifest/types.ts)에 있습니다.

## 프로그래밍 API

같은 조회 기능을 import해서 쓸 수 있습니다. Montage MCP 서버가 CLI와 같은 출력으로 답하는 방식입니다.

```ts
import { getComponents, loadManifest, renderComponent } from '@montage-ui/cli';

const manifest = loadManifest(process.cwd());
const [answer] = getComponents(manifest, ['Button']);

console.log(renderComponent(answer, manifest.index.version, 'brief'));
```
