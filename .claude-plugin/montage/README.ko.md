# Montage 플러그인 (beta)

[English](./README.md) | [한국어](./README.ko.md)

스킬 하나로 구성된 Claude Code 플러그인입니다. 코딩 에이전트가 Montage(원티드 웹 디자인 시스템)를 [`@montage-ui/cli`](../../packages/cli/README.ko.md) 명령으로 조회하게 합니다. CLI는 프로젝트에 설치된 `@montage-ui/core`를 읽습니다.

## 설치

```bash
/plugin marketplace add wanteddev/montage-web
```

```bash
/plugin install montage@montage-web
```

## 요구 사항

- 프로젝트의 `@montage-ui/core`가 4.5.0 이상이어야 합니다. 이전 버전에는 매니페스트가 없습니다.
- `@montage-ui/cli`를 core와 같은 버전으로 devDependency에 추가합니다.
- `@wantedlab.com` 구글 계정이 필요합니다. 처음 조회하기 전에 한 번 로그인합니다. `pnpm exec montage login`, `yarn montage login`, `npx @montage-ui/cli login` 중 프로젝트에 맞는 명령을 씁니다.

## Skill: montage

`@montage-ui/core`를 사용하는 프로젝트에서 UI를 만들거나 수정할 때 적용됩니다.

스킬에는 컴포넌트 문서와 버전 정보가 없습니다. 아래 세 가지만 다룹니다.

- Montage를 사용하는 조건
- CLI 실행 방법
- 명령이 실패했을 때의 대처

**워크플로우:**

1. 프로젝트의 `AGENTS.md` / `CLAUDE.md`에 Montage 블록이 있으면 그 블록을 따릅니다.
2. 프로젝트에 설치된 `@montage-ui/core`가 아직 없으면(새 프로젝트 포함) 사용자에게 묻고 core와 CLI를 같은 버전으로 설치한 뒤 `docs getting-started`를 따르고 `init`을 실행합니다. 가이드의 설치 명령에는 버전이 없으므로, 가이드가 이름을 준 `@montage-ui/*` 패키지는 모두 core와 같은 버전으로 설치하고 core는 다시 설치하지 않습니다.
3. core는 설치되어 있는데 블록이 없으면 프로젝트의 패키지 매니저에 맞는 명령(`pnpm exec montage`, `yarn montage`, `npx @montage-ui/cli`)을 고르고 `init`을 한 번 실행해 블록을 작성합니다.
4. 컴포넌트, 훅, 유틸리티, 토큰, 아이콘, 브랜드 마크, 더미 레이아웃, 가이드를 사용하기 전에 CLI로 조회합니다.

> **Note:** 스킬은 `npx montage`를 실행하지 않습니다. npm 레지스트리의 `montage`는 다른 패키지입니다.

## 스킬 수정

`SKILL.md`는 직접 수정합니다. 명령 목록과 규칙은 스킬에 없고 `montage init`이 작성하는 블록에 있습니다. 블록의 명령 목록은 `packages/cli/src/agent-text.ts`에, 규칙은 `docs/data/agent-guides/rules.md`에 있습니다.
