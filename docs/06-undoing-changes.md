# 6. Git Mein Changes Undo Karna: restore, reset, revert, reflog (Roman Urdu)

Ghalti sab se hoti hai. Achhi khabar ye hai ke Git mein taqreeban har ghalti theek ho sakti hai, bas sahi command pata honi chahiye. Is chapter mein har situation ke liye sahi tareeqa hai, aur un commands par **saaf warnings** hain jo kaam hamesha ke liye mita sakti hain.

[Home](../README.md#table-of-contents) | Pichla chapter: [Merge Conflicts](05-merge-conflicts.md) | Agla chapter: [Stash](07-stash.md)

## Is chapter mein

- [Pehle ye table dekhein: kaun si situation, kaun si command](#pehle-ye-table-dekhein-kaun-si-situation-kaun-si-command)
- [File ki changes discard karna: git restore](#file-ki-changes-discard-karna-git-restore)
- [File ko unstage karna: git restore --staged](#file-ko-unstage-karna-git-restore---staged)
- [Aakhri commit theek karna: git commit --amend](#aakhri-commit-theek-karna-git-commit---amend)
- [Commits hatana: git reset](#commits-hatana-git-reset)
- [Push ho chuki commit undo karna: git revert](#push-ho-chuki-commit-undo-karna-git-revert)
- [reset vs revert: farq](#reset-vs-revert-farq)
- [git reflog: Git ki black box](#git-reflog-git-ki-black-box)
- [Untracked files saaf karna: git clean](#untracked-files-saaf-karna-git-clean)

---

## Pehle ye table dekhein: kaun si situation, kaun si command

| Situation | Command | Khatra |
| --- | --- | --- |
| File edit ki, ab wapas pichli commit wali haalat chahiye | `git restore file` | ⚠️ Uncommitted changes khatam |
| Ghalti se `git add` kar diya | `git restore --staged file` | Safe |
| Aakhri commit ka message ghalat hai / file reh gayi (push **nahi** hui) | `git commit --amend` | Safe agar push nahi hui |
| Aakhri commit hatani hai, changes rakhni hain (push **nahi** hui) | `git reset --soft HEAD~1` | Safe |
| Aakhri commit aur us ki changes dono khatam (push **nahi** hui) | `git reset --hard HEAD~1` | ⚠️ Changes khatam |
| Commit push ho chuki hai, use undo karna hai | `git revert <hash>` | Safe |
| `reset --hard` kar diya ya branch delete ho gayi | `git reflog` | Safe (bachao ki command) |
| Untracked files/folders hatane hain | `git clean -n` phir `git clean -fd` | ⚠️ Files hamesha ke liye khatam |

> 🔑 **Sab se zaroori usool:** Jo commits **push ho chuki hain** (shared branch par), un ki history rewrite na karein (`reset`, `--amend`, `rebase`). Un ke liye `git revert` use karein.

## File ki changes discard karna: git restore

Aap ne `app.php` mein kuch changes ki, ab wo sab phenk kar aakhri commit wali file wapas chahiye:

```bash
git restore app.php
git restore .            # saari files ki uncommitted changes discard
```

> ⚠️ **Warning:** `git restore file` aap ki **uncommitted** changes ko hamesha ke liye mita deta hai. Ye changes kabhi commit nahi hui thin, isliye `reflog` bhi inhein wapas nahi la sakta. Pehle `git diff file` dekh lein. Shak ho to `git stash` karein, wo zyada mehfooz hai.

Kisi purani commit se file ka version wapas laana:

```bash
git restore --source=HEAD~2 app.php       # do commits pehle wala version
git restore --source=a1b2c3d app.php      # khaas commit ka version
```

Purane tutorials mein iske liye ye command milegi, jo ab bhi kaam karti hai:

```bash
git checkout -- app.php
```

## File ko unstage karna: git restore --staged

Ghalti se `git add .env` ya koi aur file add ho gayi? File ki changes safe rahengi, bas staging se nikal jayegi:

```bash
git restore --staged .env
```

Purana tareeqa: `git reset HEAD .env`. Dono ka kaam ek hi hai.

## Aakhri commit theek karna: git commit --amend

Commit message mein typo hai:

```bash
git commit --amend -m "Add JazzCash payment option"
```

Ek file add karna bhool gaye:

```bash
git add forgotten-file.php
git commit --amend --no-edit      # message wahi rahe, file shamil ho jaye
```

> ⚠️ **Warning:** `--amend` purani commit ki jagah **nayi commit** banata hai (hash badal jata hai). Agar commit push ho chuki hai, to amend ke baad normal push reject hoga aur force push karna parega. Shared branch par aisa na karein. Apni feature branch par, agar zaroori ho, to sirf `git push --force-with-lease` use karein.

## Commits hatana: git reset

`git reset` current branch ko kisi pichli commit par le jata hai. Teen modes hain, aur farq ye hai ke hatayi gayi commits ki **changes** ka kya hota hai:

| Mode | Commits | Staging area | Working directory (aap ki files) |
| --- | --- | --- | --- |
| `--soft` | Hat jaati hain | Changes staged rehti hain | Safe |
| `--mixed` (default) | Hat jaati hain | Changes unstaged ho jaati hain | Safe |
| `--hard` | Hat jaati hain | Saaf | ⚠️ **Changes khatam** |

```bash
# Aakhri commit undo, changes staged rahein (dobara commit karne ke liye tayyar)
git reset --soft HEAD~1

# Aakhri commit undo, changes files mein rahein lekin unstaged
git reset HEAD~1

# Aakhri 3 commits undo, saari changes files mein rahein
git reset HEAD~3
```

`HEAD~1` ka matlab hai "HEAD se ek commit pehle", `HEAD~3` matlab teen commits pehle. Hash bhi de sakte hain: `git reset --soft a1b2c3d`.

**Practical example:** aap ne 4 chhoti chhoti "wip" commits ki hain aur unhein ek saaf commit banana hai (push nahi hui):

```bash
git reset --soft HEAD~4
git commit -m "Add order export to CSV"
```

### git reset --hard: sab se khatarnaak command

```bash
git reset --hard HEAD~1
```

> ⚠️ **Warning:** `--hard` commit bhi hatata hai aur **working directory ki saari uncommitted changes bhi mita deta hai.** Commits to `reflog` se wapas mil sakti hain, lekin jo changes kabhi commit nahi hui thin wo hamesha ke liye chali jaati hain. Chalane se pehle `git status` dekhein, aur shak ho to pehle `git stash` kar lein.

Ek aam aur faydemand use: local branch ko remote jaisa bilkul saaf karna (jab local changes ki zaroorat na ho):

```bash
git fetch origin
git reset --hard origin/main
```

## Push ho chuki commit undo karna: git revert

`git revert` purani commit ko delete nahi karta. Ye ek **nayi commit** banata hai jo us commit ki changes ka ulta kar deti hai. History rewrite nahi hoti, isliye ye shared branches ke liye bilkul safe hai.

```bash
git revert a1b2c3d              # ek commit ka asar khatam
git revert HEAD                 # aakhri commit ka asar khatam
git revert --no-edit a1b2c3d    # message editor khole baghair
```

Merge commit revert karna ho to batana parta hai ke kaun sa parent "main line" hai. Aam tor par wo `1` hota hai (jis branch mein merge hua tha):

```bash
git revert -m 1 <merge-commit-hash>
```

Revert ke baad normal `git push` karein, force push ki zaroorat nahi.

## reset vs revert: farq

| | `git reset` | `git revert` |
| --- | --- | --- |
| Kya karta hai | Branch ko peeche le jata hai, commits history se hat jaati hain | Nayi commit banata hai jo changes ulat deti hai |
| History | Rewrite hoti hai | Mehfooz rehti hai |
| Push ho chuki commits par | ❌ Na karein (team ke liye masla) | ✅ Sahi tareeqa |
| Local, push na hui commits par | ✅ Theek hai | Kaam karta hai, lekin zaroorat nahi |

## git reflog: Git ki black box

`git reflog` har us jagah ka record rakhta hai jahan aap ka HEAD gaya: har commit, checkout, reset, rebase, merge. Agar aap ne `reset --hard` kar diya, ghalat rebase kar liya, ya `branch -D` se branch delete kar di, to commits aam tor par abhi bhi Git ke andar maujood hoti hain aur reflog se mil jaati hain.

```bash
git reflog
# 7c9e2f1 HEAD@{0}: reset: moving to HEAD~2
# 4b5a6c7 HEAD@{1}: commit: Add invoice PDF
# 9d8e7f6 HEAD@{2}: commit: Add invoice model
```

`reset` se pehle wali haalat `HEAD@{1}` hai. Wapas jaane ke liye:

```bash
git reset --hard 4b5a6c7
# ya
git reset --hard HEAD@{1}
```

Delete hui branch wapas laana: reflog mein us branch ki aakhri commit dhoondein aur us se nayi branch bana lein:

```bash
git branch feature/invoices 4b5a6c7
```

Ghalat merge ya rebase ke foran baad, Git pichli position `ORIG_HEAD` mein bhi rakhta hai:

```bash
git reset --hard ORIG_HEAD
```

> 💡 **Tip:** Reflog sirf aap ke local computer par hota hai aur purani entries kuch arsay baad saaf ho jaati hain (default settings mein aam tor par kayi hafte baad). Isliye ghalti ka pata chalte hi jaldi recovery karein.

## Untracked files saaf karna: git clean

Untracked files (jo kabhi `git add` nahi hui) ko `restore` ya `reset` nahi chhoote. Unhein hatane ke liye `git clean` hai.

```bash
git clean -n      # DRY RUN: sirf dikhao kya delete hoga
git clean -f      # untracked files delete
git clean -fd     # untracked files + folders delete
```

> ⚠️ **Warning:** `git clean -f` files ko recycle bin mein nahi bhejta, **seedha delete karta hai**, aur Git un ki koi copy nahi rakhta kyunke wo kabhi track hi nahi hui thin. Hamesha pehle `git clean -n` chalayein. `-x` flag (`git clean -fdx`) ignored files (jaise `.env`, `vendor/`, `node_modules/`) bhi mita deta hai, is se aur zyada ehtiyat karein.

---

[Home](../README.md#table-of-contents) | Pichla chapter: [Merge Conflicts](05-merge-conflicts.md) | Agla chapter: [Stash](07-stash.md)
