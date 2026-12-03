[![Code checks](https://img.shields.io/github/actions/workflow/status/peterstolmar-vml/eds/main.yaml?branch=main&label=code%20checks&style=for-the-badge)](https://github.com/peterstolmar-vml/eds/actions/workflows/main.yaml)
[![ESLint Security](https://img.shields.io/github/actions/workflow/status/peterstolmar-vml/eds/eslint-security.yaml?branch=main&label=eslint-security&style=for-the-badge)](https://github.com/peterstolmar-vml/eds/actions/workflows/eslint-security.yaml)

This is a demonstration of AEM Edge Delivery Services

## Environments
- Preview: https://main--eds--peterstolmar-vml.aem.page/
- Live: https://main--eds--peterstolmar-vml.aem.live/

## Documentation

https://www.aem.live/docs/ and more specifically:
1. [Developer Tutorial](https://www.aem.live/developer/tutorial)
2. [The Anatomy of a Project](https://www.aem.live/developer/anatomy-of-a-project)
3. [Web Performance](https://www.aem.live/developer/keeping-it-100)
4. [Markup, Sections, Blocks, and Auto Blocking](https://www.aem.live/developer/markup-sections-blocks)

## Installation

```sh
npm i
```

## Linting

```sh
npm run lint
```

## Local development

1. Clone this repository
2. `npm install -g @adobe/aem-cli`
3. `aem up`
4. http://localhost:3000
5. Develop in any IDE against this proxied AEM EDS site with live reload

## Branch Preview

Pushing a branch will create a separate site preview using the branch name:
https://branch-name--eds--peterstolmar-vml.aem.page/

Provide this and its main equivalent in the Pull Request to run PSI Performance
tests evaluating the performance impact of the changes in the PR.
