# Changelog

All notable changes to this project are documented in this file. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [1.1.0] - 2026-12-21

### Added

- Chapter 14: the "Need to specify how to reconcile divergent branches" error that `git pull` shows in newer Git versions when local and remote commits have diverged and no pull strategy is configured, with the one-off fix and the permanent `pull.rebase` setting. Chapter 4 now mentions this error where it explains `git pull`.
- Chapter 14: how to find the commit that introduced a bug with `git bisect`, step by step and automatically with `git bisect run`. Until now the guide only named the command. Chapter 12, the cheat sheet and the README point to it.

### Fixed

- Chapter 14: the fix for "refusing to merge unrelated histories" now uses `git pull --no-rebase origin main --allow-unrelated-histories`. Without `--no-rebase`, newer Git versions stop with "Need to specify how to reconcile divergent branches" and nothing is merged.

## [1.0.0] - 2026-12-16

### Added

- 15 chapters in Roman Urdu, from beginner to advanced: introduction and setup (including SSH keys and access tokens), basic workflow, branches, merge vs rebase, resolving merge conflicts, undoing changes (restore, reset, revert, reflog, clean), stash, tags and GitHub releases, remotes, pull requests and code review, `.gitignore`, commit message conventions, team workflows and branch protection, common mistakes and fixes, and a cheat sheet.
- Modern commands (`git switch`, `git restore`) shown alongside their older `git checkout` / `git reset` equivalents.
- Clear warnings on every command that can permanently discard work.
- `scripts/check.mjs` (`npm test`): validates relative links and heading anchors, required files, chapter structure, and that every `git <subcommand>` in the guide exists in the installed Git.
- Contributing guide with a Roman Urdu style guide.
- Text licensed under CC BY 4.0; scripts under MIT.
