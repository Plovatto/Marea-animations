# Contributing

Everyone taking part in this project is expected to follow the [code of conduct](CODE_OF_CONDUCT.md).

## Reporting issues

Open an [issue](https://github.com/Plovatto/marea-animations/issues) describing the problem, the browser and device, the steps to reproduce it, and the expected behavior. Security issues must be reported through the [security policy](SECURITY.md).

## Submitting changes

1. Create a branch from `main` prefixed with the type of change: `feat/`, `fix/`, `perf/`, `refactor/`, `chore/`, or `docs/`.
2. Write commits using [gitmoji](https://gitmoji.dev/) with [Conventional Commits](https://www.conventionalcommits.org/), for example `:sparkles: feat: add a ribbons style`. Pull request titles follow the same format and are checked automatically.
3. New features and fixes must include tests when the behavior can be tested without a GPU.
4. Before opening the pull request, run `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run check:dead`, `npm run check:dupes`, `npm run check:arch`, and `npm run build`.
5. Fill in the pull request template and describe how you checked the change in the demo.

Dependabot pull requests for patch and minor updates merge on their own once the checks pass.

## Releases

Releases are created from GitHub. Publishing a release runs the checks again and publishes the package to npm with provenance. Changes are recorded in the [changelog](CHANGELOG.md).
