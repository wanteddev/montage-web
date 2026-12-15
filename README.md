# Montage

Wanted Lab Design System for Web

[English](./README.md) | [한국어](./README.ko.md)

![hero](https://static.wanted.co.kr/montage-github/thumbnail.png)

[![license](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/wanteddev/montage-web/blob/HEAD/LICENSE.md)

## Documentation

Visit [https://montage.wanted.co.kr](https://montage.wanted.co.kr) to view the documentation.

## Packages

| Package                                                 | Description                                       |
| ------------------------------------------------------- | ------------------------------------------------- |
| [`@montage-ui/core`](./packages/core)                   | Core UI component library                         |
| [`@montage-ui/engine`](./packages/engine)               | Styling engine                                    |
| [`@montage-ui/theme`](./packages/theme)                 | Design tokens and theme definitions               |
| [`@montage-ui/icon`](./packages/icon)                   | Icon components                                   |
| [`@montage-ui/lottie`](./packages/lottie)               | Lottie animation components                       |
| [`@montage-ui/nextjs`](./packages/nextjs)               | Next.js integration (App Router & Page Router)    |
| [`@montage-ui/codemod`](./packages/codemod)             | Codemod scripts for migrations                    |
| [`@montage-ui/eslint-plugin`](./packages/eslint-plugin) | ESLint plugin for Montage best practices          |
| [`@montage-ui/brand`](./packages/brand)                 | Brand asset components                            |
| [`@montage-ui/dummy`](./packages/dummy)                 | Presentational-only reference scaffold components |
| [`@montage-ui/cli`](./packages/cli)                     | CLI for looking Montage up from the terminal      |
| [`@wanteddev/montage-mcp`](./internal/montage-mcp)      | MCP server for AI-assisted development            |

## Getting Started

Please refer to the [`@montage-ui/core` README](./packages/core/README.md) for installation and usage instructions.

## Coding agents

[`@montage-ui/cli`](./packages/cli/README.md) lets a coding agent look up components, tokens and icons at the version installed in the project. The [`montage` plugin](./.claude-plugin/montage/README.md) (beta) for Claude Code works with it: its skill makes the agent use the CLI whenever it builds UI.

> **Note:** Both are for Wanted Lab employees only. Every lookup requires signing in with a company Google account.

## Contributing

We welcome contributions! Please read our [Contributing Guide](./CONTRIBUTING.md) before submitting a Pull Request.

## License

This project is licensed under the [MIT License](./LICENSE.md).
