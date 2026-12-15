# Montage

Wanted Lab 웹 디자인 시스템

[English](./README.md) | [한국어](./README.ko.md)

![hero](https://static.wanted.co.kr/montage-github/thumbnail.png)

[![license](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/wanteddev/montage-web/blob/HEAD/LICENSE.md)

## 문서

[https://montage.wanted.co.kr](https://montage.wanted.co.kr)에서 문서를 확인할 수 있습니다.

## 패키지

| 패키지                                                  | 설명                                     |
| ------------------------------------------------------- | ---------------------------------------- |
| [`@montage-ui/core`](./packages/core)                   | 핵심 UI 컴포넌트 라이브러리              |
| [`@montage-ui/engine`](./packages/engine)               | 스타일링 엔진                            |
| [`@montage-ui/theme`](./packages/theme)                 | 디자인 토큰 및 테마 정의                 |
| [`@montage-ui/icon`](./packages/icon)                   | 아이콘 컴포넌트                          |
| [`@montage-ui/lottie`](./packages/lottie)               | Lottie 애니메이션 컴포넌트               |
| [`@montage-ui/nextjs`](./packages/nextjs)               | Next.js 통합 (App Router & Page Router)  |
| [`@montage-ui/codemod`](./packages/codemod)             | 마이그레이션용 코드모드 스크립트         |
| [`@montage-ui/eslint-plugin`](./packages/eslint-plugin) | Montage 모범 사례를 위한 ESLint 플러그인 |
| [`@montage-ui/brand`](./packages/brand)                 | 브랜드 에셋 컴포넌트                     |
| [`@montage-ui/dummy`](./packages/dummy)                 | 시각적 참조용 컴포넌트                   |
| [`@montage-ui/cli`](./packages/cli)                     | 터미널에서 Montage를 조회하는 CLI        |
| [`@wanteddev/montage-mcp`](./internal/montage-mcp)      | AI 지원 개발을 위한 MCP 서버             |

## 시작하기

설치 및 사용법은 [`@montage-ui/core` README](./packages/core/README.ko.md)를 참고해주세요.

## 코딩 에이전트

[`@montage-ui/cli`](./packages/cli/README.ko.md)로 코딩 에이전트가 프로젝트에 설치된 버전의 컴포넌트, 토큰, 아이콘을 조회합니다. Claude Code용 [`montage` 플러그인](./.claude-plugin/montage/README.ko.md)(beta)은 이 CLI와 함께 동작합니다. 플러그인의 스킬은 에이전트가 UI를 만들 때 CLI를 쓰게 합니다.

> **Note:** 둘 다 원티드랩 사내 전용입니다. 조회하려면 회사 구글 계정으로 로그인해야 합니다.

## 기여하기

기여를 환영합니다! Pull Request를 제출하기 전에 [기여 가이드](./CONTRIBUTING.md)를 읽어주세요.

## 라이선스

이 프로젝트는 [MIT 라이선스](./LICENSE.md)에 따라 라이선스가 부여됩니다.
