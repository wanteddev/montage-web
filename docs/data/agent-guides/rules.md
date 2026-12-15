---
description: Rules for building UI with Montage, and the check to run before finishing
keywords: 규칙, 체크리스트, 주의사항, checklist, 링크, link, router, 라우터, as prop, polymorphic, use client, server component, 서버 컴포넌트
---

# Rules

- Use a Montage component before a raw element: `Button` not `<button>`, `Typography` not `<p>`/`<h1>`, `FlexBox`/`Grid` for layout, `TextField` not `<input>`.
- Look up the parent component (`Modal`, `Card`, `Tab`). Its answer lists the sub-components it is composed from.
- `montage search` matches words, not sentences. Search with one or two words, in Korean or English, and when it finds nothing try the English name of the pattern (dropdown, dialog, tooltip) or `montage component --list`.
- Props first (`size`, `color`, `variant`), `sx` only when no prop covers it.
- A component that navigates is a link: pass the link to `as` (`<Button as={Link} href="/jobs">`, or `as="a"`), and its props go on the component. Do not wrap a component in `<a>`, or call the router from `onClick` only to open a page. Navigating after work is done (a save, then `router.push`) stays in the handler. A component that takes `as` lists it in `montage component <Name>`.
- In a Next.js App Router project, start a file with `'use client'` when it passes an event handler or an `sx` callback (`onClick`, `sx={(theme) => …}`) or calls a hook. A file that renders components with plain props, or passes a Server Action to `action`, needs none.
- Put form inputs (`Checkbox`, `RadioGroup`, `TextField`, `Select`, `Switch`) in a `FormControl` for the label, the error message and the control state. Read `montage component FormControl` first.
- Colors are semantic tokens: `theme.semantic.*` inside an `sx` callback, or the CSS variable where there is no theme object. No raw hex values. `montage token` lists the roles.
- Spacing is written in px.
- Icons come from `@montage-ui/icon`. Find one with `montage icon <words>` before you draw or import another. It matches every word you give, so search with one or two.
- The Wanted logo comes from `montage brand`, and the symbol mark alone from `montage icon symbol`. Use them as they are: no recoloring, redrawing or cropping.
- `montage dummy` components are for demos and previews only, never for production code.
- Read `montage docs layout` before you lay out a page, and `montage docs figma` before you implement a Figma design.
- Before you finish, re-read each file you wrote. Every component and prop you used appears in `montage component <Name>` output for this project, and no raw element or hex value stands where a component or token exists.
