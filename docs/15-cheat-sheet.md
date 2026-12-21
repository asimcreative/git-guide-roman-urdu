# 15. Git Cheat Sheet Roman Urdu Mein (Git Commands List)

Saari zaroori Git commands ek jagah, Roman Urdu mein matlab ke saath. Is page ko bookmark kar lein. ⚠️ wale commands kaam mita sakte hain, chalane se pehle detail wala chapter zaroor parhein.

[Home](../README.md#table-of-contents) | Pichla chapter: [Common Mistakes](14-common-mistakes.md)

## Is chapter mein

- [Setup aur configuration](#setup-aur-configuration)
- [Repository shuru karna](#repository-shuru-karna)
- [Roz ka kaam: status, add, commit](#roz-ka-kaam-status-add-commit)
- [History aur changes dekhna](#history-aur-changes-dekhna)
- [Branches](#branches)
- [Merge aur rebase](#merge-aur-rebase)
- [Undo karna](#undo-karna)
- [Stash](#stash)
- [Remotes: push, pull, fetch](#remotes-push-pull-fetch)
- [Tags](#tags)
- [Kaam ki aur commands](#kaam-ki-aur-commands)
- [Purani command, nayi command](#purani-command-nayi-command)

---

## Setup aur configuration

| Command | Kaam |
| --- | --- |
| `git config --global user.name "Naam"` | Commits ke liye apna naam set karein |
| `git config --global user.email "email@example.com"` | Commits ke liye email set karein |
| `git config --global init.defaultBranch main` | Naye repos ki default branch `main` |
| `git config --global core.editor "code --wait"` | VS Code ko Git ka editor banayein |
| `git config --global pull.rebase true` | `git pull` hamesha rebase ke saath |
| `git config --list` | Saari settings dekhein |
| `git help <command>` | Kisi command ka manual |

Detail: [Chapter 1](01-introduction-and-setup.md)

## Repository shuru karna

| Command | Kaam |
| --- | --- |
| `git init` | Current folder ko Git repository banayein |
| `git init -b main` | `main` branch ke saath nayi repository |
| `git clone <url>` | Remote repository ki copy apne computer par |
| `git clone <url> folder-name` | Apni pasand ke folder naam ke saath clone |

## Roz ka kaam: status, add, commit

| Command | Kaam |
| --- | --- |
| `git status` | Kya badla, kya staged hai, kya untracked |
| `git status -s` | Short status |
| `git add <file>` | File stage karein |
| `git add .` | Current folder ki saari changes stage karein |
| `git add -p` | Changes hissa hissa dekh kar stage karein |
| `git commit -m "message"` | Staged changes ki commit banayein |
| `git commit -am "message"` | Tracked files add + commit ek saath |
| `git rm <file>` | File delete kar ke deletion stage karein |
| `git mv <old> <new>` | File rename/move kar ke stage karein |

Detail: [Chapter 2](02-basic-workflow.md)

## History aur changes dekhna

| Command | Kaam |
| --- | --- |
| `git log` | Poori commit history |
| `git log --oneline` | Har commit ek line mein |
| `git log --oneline --graph --all` | Saari branches ka graph |
| `git log -p <file>` | Ek file ki history, changes ke saath |
| `git show <hash>` | Ek commit ki detail |
| `git diff` | Unstaged changes |
| `git diff --staged` | Staged changes (agle commit mein kya jayega) |
| `git diff main..feature/x` | Do branches ka farq |
| `git blame <file>` | Har line kis ne aur kab badli |

## Branches

| Command | Kaam |
| --- | --- |
| `git branch` | Local branches ki list |
| `git branch -a` | Local + remote branches |
| `git switch <branch>` | Branch par jayein |
| `git switch -c <branch>` | Nayi branch banayein aur us par jayein |
| `git switch -` | Pichli branch par wapas |
| `git branch -m <new-name>` | Current branch ka naam badlein |
| `git branch -d <branch>` | Merge ho chuki branch delete |
| `git branch -D <branch>` | ⚠️ Branch force delete (merge na hui ho tab bhi) |
| `git push origin --delete <branch>` | Remote branch delete |

Detail: [Chapter 3](03-branches.md)

## Merge aur rebase

| Command | Kaam |
| --- | --- |
| `git merge <branch>` | Branch ko current branch mein merge karein |
| `git merge --no-ff <branch>` | Hamesha merge commit banayein |
| `git merge --squash <branch>` | Branch ki saari changes ek commit ke liye stage karein |
| `git merge --abort` | Conflict wala merge cancel |
| `git rebase main` | Current branch ko `main` ke upar dobara lagayein |
| `git rebase -i HEAD~3` | Aakhri 3 commits edit/squash/reword karein |
| `git rebase --continue` | Conflict theek kar ke rebase aage barhayein |
| `git rebase --abort` | Rebase cancel |
| `git cherry-pick <hash>` | Kisi aur branch ki ek commit yahan copy karein |

Detail: [Chapter 4](04-merge-vs-rebase.md), [Chapter 5](05-merge-conflicts.md)

## Undo karna

| Command | Kaam |
| --- | --- |
| `git restore <file>` | ⚠️ File ki uncommitted changes discard |
| `git restore --staged <file>` | File unstage (changes safe rehti hain) |
| `git restore --source=<hash> <file>` | File ka purana version wapas laayein |
| `git commit --amend` | Aakhri commit theek karein (push se pehle) |
| `git reset --soft HEAD~1` | Aakhri commit hatayein, changes staged rahein |
| `git reset HEAD~1` | Aakhri commit hatayein, changes unstaged rahein |
| `git reset --hard HEAD~1` | ⚠️ Aakhri commit aur us ki changes khatam |
| `git revert <hash>` | Nayi commit jo purani commit ka asar khatam kare (push ho chuki commits ke liye safe) |
| `git reflog` | HEAD ki poori movement history: kho gayi commits dhoondein |
| `git clean -n` | Dikhayein kaun si untracked files delete hongi |
| `git clean -fd` | ⚠️ Untracked files aur folders delete |

Detail: [Chapter 6](06-undoing-changes.md)

## Stash

| Command | Kaam |
| --- | --- |
| `git stash` | Changes side par rakhein |
| `git stash push -m "message"` | Naam ke saath stash |
| `git stash -u` | Untracked files bhi stash karein |
| `git stash list` | Saari stashes dekhein |
| `git stash pop` | Sab se nayi stash wapas laayein aur list se hatayein |
| `git stash apply stash@{1}` | Khaas stash wapas laayein (list mein rahe) |
| `git stash show -p` | Stash ki changes dekhein |
| `git stash drop stash@{1}` | ⚠️ Ek stash delete |
| `git stash clear` | ⚠️ Saari stashes delete |

Detail: [Chapter 7](07-stash.md)

## Remotes: push, pull, fetch

| Command | Kaam |
| --- | --- |
| `git remote -v` | Remotes aur un ke URLs |
| `git remote add origin <url>` | Remote add karein |
| `git remote set-url origin <url>` | Remote ka URL badlein |
| `git push -u origin <branch>` | Branch pehli dafa push aur upstream set karein |
| `git push` | Current branch push karein |
| `git fetch` | Remote se naya data laayein (files nahi badaltin) |
| `git fetch --prune` | Fetch + delete hui remote branches ke references saaf |
| `git pull` | Fetch + merge |
| `git pull --rebase` | Fetch + rebase |
| `git push --force-with-lease` | ⚠️ Rewrite ki hui apni branch safe tareeqay se force push |

Detail: [Chapter 9](09-remotes.md)

## Tags

| Command | Kaam |
| --- | --- |
| `git tag` | Saare tags |
| `git tag -a v1.0.0 -m "message"` | Annotated tag banayein |
| `git push origin v1.0.0` | Ek tag push karein |
| `git push origin --tags` | Saare tags push karein |
| `git tag -d v1.0.0` | Local tag delete |
| `git push origin --delete v1.0.0` | Remote tag delete |

Detail: [Chapter 8](08-tags-and-releases.md)

## Kaam ki aur commands

| Command | Kaam |
| --- | --- |
| `git rm --cached <file>` | File ko Git se hatayein, disk par rehne dein |
| `git check-ignore -v <file>` | File kyun ignore ho rahi hai |
| `git ls-files` | Tracked files ki list |
| `git shortlog -sn` | Har contributor ki commits ki ginti |
| `git log --author="Naam"` | Ek shakhs ki commits |
| `git bisect start` | Binary search se bug wali commit dhoondna shuru karein ([tareeqa](14-common-mistakes.md#bug-kis-commit-se-aaya-git-bisect)) |
| `git describe --tags` | Current commit sab se qareebi tag se kitna aage hai |

## Purani command, nayi command

Purane tutorials mein `checkout` aur `reset` har jagah milte hain. Ye ab bhi kaam karte hain, lekin naye alternatives zyada wazeh hain:

| Kaam | Naya | Purana |
| --- | --- | --- |
| Branch par jana | `git switch main` | `git checkout main` |
| Nayi branch bana kar jana | `git switch -c feature/x` | `git checkout -b feature/x` |
| File ki changes discard | `git restore app.php` | `git checkout -- app.php` |
| File unstage | `git restore --staged app.php` | `git reset HEAD app.php` |
| Commit par detached HEAD | `git switch --detach a1b2c3d` | `git checkout a1b2c3d` |

---

[Home](../README.md#table-of-contents) | Pichla chapter: [Common Mistakes](14-common-mistakes.md)
