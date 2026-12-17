# Git Guide in Roman Urdu: Git aur GitHub Asaan Zubaan Mein

**Git aur GitHub seekhein, bilkul shuru se le kar advanced tak, simple Roman Urdu mein.** Har command English mein (jaise terminal mein likhte hain), aur samjhana aisi zubaan mein jaise Pakistani developers aapas mein baat karte hain.

*A free, beginner-to-advanced Git and GitHub tutorial written in Roman Urdu (Urdu in Latin script) for developers in Pakistan and India. Commands stay in English; explanations are in Roman Urdu.*

[![CI](https://github.com/asimcreative/git-guide-roman-urdu/actions/workflows/ci.yml/badge.svg)](https://github.com/asimcreative/git-guide-roman-urdu/actions/workflows/ci.yml) [![Content: CC BY 4.0](https://img.shields.io/badge/content-CC%20BY%204.0-lightgrey.svg)](LICENSE) [![Scripts: MIT](https://img.shields.io/badge/scripts-MIT-blue.svg)](LICENSE-CODE) [![Chapters: 15](https://img.shields.io/badge/chapters-15-success.svg)](#table-of-contents) [![Language: Roman Urdu](https://img.shields.io/badge/language-Roman%20Urdu-0a7d3b.svg)](#table-of-contents) [![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

## Table of contents

- [Ye guide kis ke liye hai?](#ye-guide-kis-ke-liye-hai)
- [Chapters](#chapters)
- [Is guide ko kaise parhein](#is-guide-ko-kaise-parhein)
- [Sab se zaroori 10 commands](#sab-se-zaroori-10-commands)
- [Checks](#checks)
- [Contributing](#contributing)
- [License](#license)
- [Author](#author)

## Ye guide kis ke liye hai?

- **Students aur beginners** jo pehli dafa Git seekh rahe hain aur English documentation mushkil lagti hai.
- **Freelancers aur junior developers** jo ab tak sirf `add`, `commit`, `push` jaante hain aur branches, rebase ya conflicts se darte hain.
- **Team leads aur software houses** jo naye developers ko onboard karte waqt ek Roman Urdu reference dena chahte hain.

Is guide mein Git ki naye aur purane dono commands hain: `git switch` aur `git restore` (Git 2.23+) ke saath `git checkout` bhi, kyunke purane tutorials aur Stack Overflow par aap ko wohi milegi.

## Chapters

| # | Chapter | Kya seekhenge |
| --- | --- | --- |
| 1 | [Git Kya Hai aur Setup](docs/01-introduction-and-setup.md) | Git vs GitHub, install, `git config`, SSH key, personal access token |
| 2 | [Basic Workflow](docs/02-basic-workflow.md) | Working directory, staging area, `init`, `clone`, `status`, `add`, `commit`, `log`, `diff` |
| 3 | [Branches](docs/03-branches.md) | `git switch`, `git checkout`, branch banana, rename, delete, detached HEAD, naming |
| 4 | [Merge vs Rebase](docs/04-merge-vs-rebase.md) | Fast-forward, merge commit, rebase, sunehri usool, `pull --rebase`, interactive rebase, squash |
| 5 | [Merge Conflicts Resolve Karna](docs/05-merge-conflicts.md) | Conflict markers, step by step hal, `--ours` / `--theirs`, abort, VS Code |
| 6 | [Undo Karna: restore, reset, revert](docs/06-undoing-changes.md) | `restore`, `--amend`, `reset --soft/--mixed/--hard`, `revert`, `reflog`, `clean` (warnings ke saath) |
| 7 | [Git Stash](docs/07-stash.md) | Adhoora kaam side par rakhna, `pop` vs `apply`, untracked files, stash se branch |
| 8 | [Tags aur Releases](docs/08-tags-and-releases.md) | Annotated tags, tags push karna, Semantic Versioning, GitHub Releases |
| 9 | [Remotes: push, pull, fetch](docs/09-remotes.md) | `origin`, `upstream`, fetch vs pull, tracking branches, fork, `--force-with-lease` |
| 10 | [Pull Requests](docs/10-pull-requests.md) | PR banana, achhi description, issues link karna, merge ke teen tareeqay, code review, `gh` CLI |
| 11 | [.gitignore](docs/11-gitignore.md) | Patterns, Laravel/Node examples, tracked file ignore karna, `check-ignore`, global gitignore |
| 12 | [Commit Messages](docs/12-commit-messages.md) | Achhe vs bure messages, structure, Conventional Commits, breaking changes, atomic commits |
| 13 | [Team Workflows](docs/13-team-workflows.md) | GitHub Flow, Git Flow, trunk-based, branch protection, chhoti team ka setup |
| 14 | [Aam Ghaltiyan aur Hal](docs/14-common-mistakes.md) | Ghalat branch par commit, `.env` commit ho gaya, push reject, reflog se recovery, aam errors |
| 15 | [Cheat Sheet](docs/15-cheat-sheet.md) | Saari zaroori commands ek page par, purani vs nayi commands |

## Is guide ko kaise parhein

- **Bilkul naye hain?** Chapter 1 se 3 tarteeb se parhein aur har command apne computer par chala kar dekhein. Ek practice folder bana lein, ghalti karne se na darein.
- **Basic aata hai?** Seedha [Merge vs Rebase](docs/04-merge-vs-rebase.md), [Undo Karna](docs/06-undoing-changes.md) aur [Aam Ghaltiyan](docs/14-common-mistakes.md) parhein. Ye wo chapters hain jo asal kaam mein sab se zyada kaam aate hain.
- **Team mein kaam shuru kar rahe hain?** [Pull Requests](docs/10-pull-requests.md), [Commit Messages](docs/12-commit-messages.md) aur [Team Workflows](docs/13-team-workflows.md).
- **Jaldi mein hain?** [Cheat Sheet](docs/15-cheat-sheet.md) bookmark kar lein.

> ⚠️ Jin commands se kaam hamesha ke liye mit sakta hai (jaise `git reset --hard`, `git clean -f`, `git push --force`), un par har jagah saaf warning di gayi hai. Unhein pehle kisi practice repository mein try karein.

## Sab se zaroori 10 commands

```bash
git clone <url>                 # project apne computer par laao
git status                      # kya badla hai?
git add .                       # changes stage karo
git commit -m "Add login page"  # commit banao
git push                        # GitHub par bhejo
git pull                        # GitHub se latest lao
git switch -c feature/login     # nayi branch banao aur us par jao
git merge feature/login         # branch ko current branch mein milao
git log --oneline               # history dekho
git restore app.php             # file ki uncommitted changes discard (dhyan se!)
```

## Checks

```bash
npm test
```

`scripts/check.mjs` (Node 18+, koi dependency nahi) check karta hai ke:

- saari zaroori files maujood hain aur har chapter README se linked hai,
- Markdown ke saare relative links aur `#anchors` sahi headings tak pahunchte hain,
- har chapter mein title, "Is chapter mein" contents list, Home link aur kam az kam ek code block hai,
- code blocks aur tables mein likhi har `git <command>` asal Git subcommand hai (installed Git ki `git help -a` list se match ki jati hai, Git na ho to ye step skip hota hai).

## Contributing

Ghalti nazar aaye, koi command purani ho gayi ho, ya kisi baat ko aur asaan alfaaz mein likh sakte hain? Issue ya pull request zaroor bhejein. Pehle [CONTRIBUTING.md](CONTRIBUTING.md) parh lein. Short mein: commands English mein, samjhana simple Roman Urdu mein, khatarnaak commands ke saath warning, aur PR se pehle `npm test`.

## License

Is guide ka text [Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE) ke tehat hai: aap ise share aur adapt kar sakte hain, commercial kaam ke liye bhi, bas credit dein aur is repository ka link dein. Scripts [MIT License](LICENSE-CODE) ke tehat hain.

Copyright © 2026 Muhammad Asim Saleem.

## Author

Written by **[Muhammad Asim Saleem](https://www.asimsaleem.dev)**, Karachi se ek full-stack Laravel aur PHP developer, 9 saal se zyada ke tajurbe ke saath. Mazeed open-source kaam [GitHub @asimcreative](https://github.com/asimcreative) par.

Agar is guide se faida hua ho to repository ko ⭐ star zaroor karein, taake doosre developers tak bhi pahunche.
