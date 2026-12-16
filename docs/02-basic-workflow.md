# 2. Git Basic Workflow: init, add, commit, status, log (Roman Urdu)

Roz ka Git kaam zyada tar inhi chand commands se hota hai. Is chapter ke baad aap apna project Git mein rakh kar commits bana sakenge aur history dekh sakenge.

[Home](../README.md#table-of-contents) | Pichla chapter: [Introduction and Setup](01-introduction-and-setup.md) | Agla chapter: [Branches](03-branches.md)

## Is chapter mein

- [Teen areas: working directory, staging area, repository](#teen-areas-working-directory-staging-area-repository)
- [Naya repository banana: git init](#naya-repository-banana-git-init)
- [Maujooda repository copy karna: git clone](#maujooda-repository-copy-karna-git-clone)
- [Kya badla hai? git status aur git diff](#kya-badla-hai-git-status-aur-git-diff)
- [Staging: git add](#staging-git-add)
- [Commit banana: git commit](#commit-banana-git-commit)
- [History dekhna: git log aur git show](#history-dekhna-git-log-aur-git-show)
- [Files delete ya rename karna: git rm aur git mv](#files-delete-ya-rename-karna-git-rm-aur-git-mv)
- [Poora example: shuru se aakhir tak](#poora-example-shuru-se-aakhir-tak)

---

## Teen areas: working directory, staging area, repository

Git ko samajhne ke liye ye teen jagahein samajhna sab se zaroori hai:

| Area | Kya hai | Kaise pahunchte hain |
| --- | --- | --- |
| **Working directory** | Aap ke project ka folder, jahan aap files edit karte hain | Bas file edit karein |
| **Staging area** (index) | "Agle commit mein kya jayega" ki list | `git add` |
| **Repository** (`.git` folder) | Saari commits ki history | `git commit` |

Isay aise samjhein: staging area ek tokri hai. Aap ne 5 files change ki hain, lekin agle commit mein sirf 2 dalni hain. To sirf un 2 ko `git add` se tokri mein daalein aur phir `git commit` se tokri ka saaman history mein save kar dein.

```text
edit files  --git add-->  staging area  --git commit-->  repository (history)
```

## Naya repository banana: git init

Kisi bhi folder ko Git repository banane ke liye:

```bash
mkdir my-shop
cd my-shop
git init
```

Is se folder ke andar ek chhupa hua `.git` folder ban jata hai. Saari history isi mein rehti hai.

> ⚠️ **Warning:** `.git` folder ko kabhi delete na karein, warna poori history khatam ho jayegi. Folder mein sirf code rahega.

Agar default branch ka naam set nahi kiya to `init` ke saath bhi bata sakte hain:

```bash
git init -b main
```

## Maujooda repository copy karna: git clone

GitHub ya kisi aur jagah se project apne computer par laane ke liye:

```bash
git clone git@github.com:username/my-shop.git
git clone https://github.com/username/my-shop.git

# Folder ka naam apni marzi ka:
git clone git@github.com:username/my-shop.git shop-local
```

`clone` poori history download karta hai aur `origin` naam ka remote khud set kar deta hai (remotes [chapter 9](09-remotes.md) mein).

## Kya badla hai? git status aur git diff

`git status` sab se zyada use hone wali command hai. Ye batati hai ke kaun si files badli hain, kaun si staged hain aur kaun si bilkul nayi hain (untracked).

```bash
git status
git status -s     # short version
```

Short version mein `M` ka matlab modified, `A` added, `??` untracked hai.

Exact kya change hua, line by line dekhne ke liye:

```bash
git diff             # wo changes jo abhi staged NAHI hain
git diff --staged    # wo changes jo staged hain (agle commit mein jayenge)
git diff app.php     # sirf ek file
```

> 💡 **Tip:** Commit karne se pehle hamesha `git diff --staged` dekh lein. Is se ghalti se `dd()` ya `console.log` commit hone se bach jata hai.

## Staging: git add

```bash
git add index.php              # ek file
git add src/ tests/            # poore folders
git add .                      # current folder ki saari changes
git add -p                     # har change ka hissa dekh kar y/n se chunein
```

`git add -p` (patch mode) bahut kaam ki cheez hai. Agar ek file mein do alag kaam kiye hain (bug fix aur formatting), to aap unhein alag alag commits mein daal sakte hain.

> ⚠️ **Warning:** `git add .` andha dhund use na karein. Pehle `git status` dekhein ke koi `.env`, password wali file ya bari zip file to nahi ja rahi. Aisi files ko [.gitignore](11-gitignore.md) mein daalein.

## Commit banana: git commit

```bash
git commit -m "Add product listing page"
```

Agar message lamba likhna hai (title + detail), to `-m` ke baghair chalayein. Git aap ka editor khol dega:

```bash
git commit
```

Jo files pehle se tracked hain unhein add aur commit ek saath karne ke liye:

```bash
git commit -am "Fix price rounding on cart page"
```

> 💡 **Tip:** `-a` sirf un files ko pakarta hai jo pehle se Git mein hain. Nayi files ke liye `git add` zaroori hai.

Achha commit message kaise likhein, ye [chapter 12](12-commit-messages.md) mein detail se hai. Short mein: chhota, saaf, aur batayein ke commit *kya* karta hai.

## History dekhna: git log aur git show

```bash
git log                                    # poori detail
git log --oneline                          # har commit ek line mein
git log --oneline --graph --all --decorate # branches ka graph
git log -5                                 # sirf aakhri 5 commits
git log --author="Ahmed"                   # ek bande ki commits
git log -- app/Models/User.php             # sirf ek file ki history
git log -p -- app/Models/User.php          # file ki history, changes ke saath
```

Kisi ek commit ki detail dekhne ke liye us ka hash (ya hash ke pehle 7 characters) use karein:

```bash
git show a1b2c3d
```

Kisi file ki har line kis commit mein aakhri dafa badli, ye dekhne ke liye:

```bash
git blame app/Models/User.php
```

## Files delete ya rename karna: git rm aur git mv

```bash
git rm old-file.php              # file delete karo aur deletion stage karo
git mv header.php partials/header.php   # rename/move aur stage
```

Agar aap ne file normal tareeqay se (Explorer ya `rm` se) delete ya rename kar di, to bhi koi masla nahi. `git add -A` (ya `git add .`) chala dein, Git khud samajh jata hai.

## Poora example: shuru se aakhir tak

```bash
mkdir portfolio
cd portfolio
git init -b main

echo "# My Portfolio" > README.md
git status                    # README.md untracked hai
git add README.md
git commit -m "Add README"

echo "<h1>Ahmed Khan</h1>" > index.html
git add index.html
git commit -m "Add home page"

git log --oneline
# 3f2a9c1 Add home page
# 8b1d4e7 Add README
```

Mubarak ho! Aap ki repository mein ab do commits hain. Agle chapter mein hum branches banayenge.

---

[Home](../README.md#table-of-contents) | Pichla chapter: [Introduction and Setup](01-introduction-and-setup.md) | Agla chapter: [Branches](03-branches.md)
