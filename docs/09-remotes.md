# 9. Git Remotes: push, pull, fetch aur GitHub se Connect Karna (Roman Urdu)

**Remote** kisi doosri jagah (aam tor par GitHub, GitLab ya Bitbucket) par rakhi gayi aap ki repository ki copy hai. Is chapter mein seekhenge ke local repository ko GitHub se kaise jorte hain aur code upar neeche kaise bhejte hain.

[Home](../README.md#table-of-contents) | Pichla chapter: [Tags and Releases](08-tags-and-releases.md) | Agla chapter: [Pull Requests](10-pull-requests.md)

## Is chapter mein

- [Remotes dekhna](#remotes-dekhna)
- [Local project ko GitHub par daalna](#local-project-ko-github-par-daalna)
- [git push](#git-push)
- [git fetch vs git pull](#git-fetch-vs-git-pull)
- [Tracking branches aur upstream](#tracking-branches-aur-upstream)
- [Remote ka URL badalna (HTTPS se SSH)](#remote-ka-url-badalna-https-se-ssh)
- [Fork ke saath kaam: origin aur upstream](#fork-ke-saath-kaam-origin-aur-upstream)
- [Force push: kab aur kaise](#force-push-kab-aur-kaise)

---

## Remotes dekhna

```bash
git remote               # remotes ke naam
git remote -v            # naam + URLs
git remote show origin   # detail: branches, tracking, waghera
```

`origin` sirf ek naam hai, koi khaas lafz nahi. Lekin riwayat hai ke apni main remote ko `origin` kehte hain, aur `git clone` bhi yahi naam deta hai.

## Local project ko GitHub par daalna

**Step 1:** GitHub par nayi, **khaali** repository banayein (README, .gitignore ya license add kiye baghair, warna pehle push par history mismatch hogi).

**Step 2:** Local project mein remote add karein aur push karein:

```bash
git remote add origin git@github.com:username/my-shop.git
git branch -M main
git push -u origin main
```

- `git branch -M main` current branch ka naam `main` kar deta hai (agar pehle se `main` hai to kuch nahi badalta).
- `-u` (ya `--set-upstream`) local `main` ko `origin/main` se jor deta hai. Is ke baad sirf `git push` aur `git pull` likhna kaafi hai.

## git push

```bash
git push                          # current branch ko us ki upstream par
git push origin main              # wazeh tor par: main ko origin par
git push -u origin feature/cart   # nayi branch pehli dafa push
```

Agar push **reject** ho jaye ("Updates were rejected because the remote contains work that you do not have locally"), to iska matlab hai ke kisi aur ne pehle push kar diya. Pehle un ki changes lein, phir push karein:

```bash
git pull --rebase
git push
```

> ⚠️ **Warning:** Reject hone par seedha `--force` mat lagayein. Is se teammate ka kaam mit sakta hai. Neeche [force push](#force-push-kab-aur-kaise) wala hissa dekhein.

## git fetch vs git pull

| Command | Kya karta hai |
| --- | --- |
| `git fetch` | Remote se nayi commits aur branches download karta hai, lekin aap ki files ya branch **nahi** chhedta |
| `git pull` | `git fetch` + current branch mein merge (ya `--rebase` ho to rebase) |

```bash
git fetch                          # origin se sab naya lao
git fetch --prune                  # remote par delete hui branches ke purane references bhi saaf karo
git log --oneline main..origin/main   # dekho remote par kya naya aaya hai
git pull                           # ab apni branch mein le aao
```

> 💡 **Tip:** `fetch` hamesha safe hai. Jab samajh na aaye ke pull karne se kya hoga, pehle `fetch` kar ke dekh lein ke remote par kya naya hai.

Har fetch par prune khud ho, is ke liye:

```bash
git config --global fetch.prune true
```

## Tracking branches aur upstream

Jab local branch kisi remote branch se "judi" ho, to Git bata sakta hai ke aap kitni commits aage ya peeche hain:

```bash
git status
# Your branch is ahead of 'origin/main' by 2 commits.

git branch -vv
# * main  3f2a9c1 [origin/main: ahead 2] Add home page
```

Kisi maujooda branch ka upstream set karna:

```bash
git branch -u origin/main
```

## Remote ka URL badalna (HTTPS se SSH)

HTTPS se clone kiya tha aur ab SSH use karna hai, ya repository ka naam/owner badal gaya hai:

```bash
git remote set-url origin git@github.com:username/new-repo-name.git
git remote -v
```

Doosre remote commands:

```bash
git remote rename origin github
git remote remove old-server
```

## Fork ke saath kaam: origin aur upstream

Open source mein aap kisi ki repository ko **fork** karte hain (GitHub par apne account mein copy). Is surat mein do remotes hote hain:

- `origin`: aap ka fork (yahan aap push kar sakte hain)
- `upstream`: asal project (yahan se latest code lete hain)

```bash
git clone git@github.com:your-username/project.git
cd project
git remote add upstream https://github.com/original-owner/project.git
```

Asal project ki nayi changes apne fork mein laana:

```bash
git fetch upstream
git switch main
git merge upstream/main         # ya: git rebase upstream/main
git push origin main
```

GitHub ki website par fork page par **Sync fork** button bhi yahi kaam karta hai.

## Force push: kab aur kaise

Force push remote branch ko aap ki local branch se **overwrite** kar deta hai. Iski zaroorat tab parti hai jab aap ne apni hi feature branch par history rewrite ki ho (rebase, amend, squash).

```bash
git push --force-with-lease
```

> ⚠️ **Warning:**
> - Shared branches (`main`, `develop`) par **kabhi** force push na karein.
> - Saada `git push --force` ke bajaye hamesha `--force-with-lease` use karein. Agar aap ke aakhri fetch ke baad kisi ne us branch par push kiya hai, to `--force-with-lease` ruk jata hai aur doosre ka kaam bach jata hai.
> - Team ki main branches par GitHub ki **branch protection** laga dein, jo force push ko rok deti hai ([chapter 13](13-team-workflows.md#branch-protection)).

---

[Home](../README.md#table-of-contents) | Pichla chapter: [Tags and Releases](08-tags-and-releases.md) | Agla chapter: [Pull Requests](10-pull-requests.md)
