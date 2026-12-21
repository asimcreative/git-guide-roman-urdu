# 14. Git Ki Aam Ghaltiyan aur Un Ka Hal (Common Git Mistakes and Fixes in Roman Urdu)

Ye wo masail hain jo taqreeban har developer ke saath kabhi na kabhi hote hain. Har ek ke saath error message (jo aap search karenge), wajah aur hal diya gaya hai.

[Home](../README.md#table-of-contents) | Pichla chapter: [Team Workflows](13-team-workflows.md) | Agla chapter: [Cheat Sheet](15-cheat-sheet.md)

## Is chapter mein

- [Ghalat branch par commit kar diya](#ghalat-branch-par-commit-kar-diya)
- [Commit message ghalat hai ya file reh gayi](#commit-message-ghalat-hai-ya-file-reh-gayi)
- [Ghalti se .env ya password commit ho gaya](#ghalti-se-env-ya-password-commit-ho-gaya)
- [Push reject: "Updates were rejected"](#push-reject-updates-were-rejected)
- [Pull par "Need to specify how to reconcile divergent branches"](#pull-par-need-to-specify-how-to-reconcile-divergent-branches)
- [Kharab commit push ho gayi](#kharab-commit-push-ho-gayi)
- [Bug kis commit se aaya? git bisect](#bug-kis-commit-se-aaya-git-bisect)
- [reset --hard kar diya ya branch delete ho gayi](#reset---hard-kar-diya-ya-branch-delete-ho-gayi)
- [Detached HEAD mein kaam kar liya](#detached-head-mein-kaam-kar-liya)
- [Merge ya rebase ke beech phans gaye](#merge-ya-rebase-ke-beech-phans-gaye)
- [Lock file mein conflict](#lock-file-mein-conflict)
- ["Author identity unknown"](#author-identity-unknown)
- ["Permission denied (publickey)"](#permission-denied-publickey)
- ["refusing to merge unrelated histories"](#refusing-to-merge-unrelated-histories)
- [Bari file push nahi ho rahi](#bari-file-push-nahi-ho-rahi)
- [Bina kuch badle saari files changed dikh rahi hain](#bina-kuch-badle-saari-files-changed-dikh-rahi-hain)
- ["fatal: not a git repository"](#fatal-not-a-git-repository)

---

## Ghalat branch par commit kar diya

Aap ne feature ka kaam `main` par commit kar diya, aur abhi **push nahi** kiya.

**Hal 1: commits ko nayi branch par le jayein**

```bash
git switch -c feature/reports     # nayi branch, in commits ke saath
git switch main
git reset --hard origin/main      # main ko wapas remote jaisa kar do
```

> ⚠️ **Warning:** `reset --hard` se pehle `git status` dekh lein ke koi uncommitted kaam to nahi. Commits nayi branch par mehfooz hain.

**Hal 2: commit kisi maujooda branch par chahiye**

```bash
git log --oneline -3              # commit ka hash note karo, maslan a1b2c3d
git switch feature/reports
git cherry-pick a1b2c3d           # commit yahan copy karo
git switch main
git reset --hard HEAD~1           # main se hata do
```

Agar ghalat branch wali commit **push ho chuki** hai aur wo branch shared hai, to `reset` ke bajaye `git revert` use karein.

## Commit message ghalat hai ya file reh gayi

Sirf aakhri commit, aur **push nahi** hui:

```bash
git commit --amend -m "Correct message"

git add forgotten.php
git commit --amend --no-edit
```

Purani commits ka message badalna ho to interactive rebase mein `reword` use karein ([chapter 4](04-merge-vs-rebase.md#interactive-rebase-commits-saaf-karna)).

## Ghalti se .env ya password commit ho gaya

Ye sab se sangeen ghalti hai, isliye tarteeb se chalein:

**Step 1, sab se pehle: secret badal dein.** Database password, API keys, tokens, sab nayi banayein aur purani band karein. Agar repository push ho chuki hai to maan lein ke secret leak ho chuka hai. History saaf karna baad ki baat hai; secret badalna hi asal hifazat hai.

**Step 2: file ko aage track hone se rokein:**

```bash
echo ".env" >> .gitignore
git rm --cached .env
git commit -m "Stop tracking .env"
```

**Step 3: history se nikalna (agar zaroori ho).** Agar abhi push nahi hua aur ye aakhri commit thi, to `git rm --cached .env` ke baad `git commit --amend` kaafi hai. Agar file purani commits mein hai ya push ho chuki hai, to poori history rewrite karni paregi. Iske liye alag se install hone wala tool [git-filter-repo](https://github.com/newren/git-filter-repo) aam tor par use hota hai:

```bash
git filter-repo --invert-paths --path .env
```

> ⚠️ **Warning:** History rewrite ke baad har commit ka hash badal jata hai, force push karna parta hai, aur har teammate ko repository dobara clone karni parti hai. Purani copies (forks, doosron ke computers) mein secret phir bhi reh sakta hai. GitHub ki documentation mein "Removing sensitive data from a repository" guide poora tareeqa batati hai. Isliye **Step 1 kabhi skip na karein.**

## Push reject: "Updates were rejected"

```text
! [rejected]        main -> main (fetch first)
error: failed to push some refs to 'github.com:username/repo.git'
hint: Updates were rejected because the remote contains work that you do not have locally.
```

**Wajah:** kisi aur ne (ya aap ne doosre computer se) pehle push kar diya. **Hal:** pehle remote ki changes lein:

```bash
git pull --rebase
git push
```

Conflict aaye to [chapter 5](05-merge-conflicts.md) dekhein. Force push yahan hal **nahi** hai.

## Pull par "Need to specify how to reconcile divergent branches"

```text
hint: You have divergent branches and need to specify how to reconcile them.
hint: You can do so by running one of the following commands sometime before
hint: your next pull:
hint:
hint:   git config pull.rebase false  # merge
hint:   git config pull.rebase true   # rebase
hint:   git config pull.ff only       # fast-forward only
fatal: Need to specify how to reconcile divergent branches.
```

**Wajah:** aap ki local branch mein aisi commits hain jo remote par nahi, aur remote par aisi commits hain jo aap ke paas nahi. Git ke naye versions aisi surat mein khud merge ya rebase nahi chunte, jab tak aap ne pull ka tareeqa set na kiya ho. Is error se kuch nahi bigarta: aap ki commits aur files wese hi hain.

**Hal:** is dafa ke liye tareeqa command mein bata dein, phir push karein:

```bash
git pull --rebase       # apni commits remote ki commits ke upar (saaf history)
git push
```

Merge commit chahiye to `git pull --no-rebase` chalayein. Hamesha ke liye ek default set kar dein taa ke ye sawal dobara na aaye ([chapter 4](04-merge-vs-rebase.md#git-pull---rebase)):

```bash
git config --global pull.rebase true
```

## Kharab commit push ho gayi

Production toot gaya aur wajah ek commit hai jo `main` par push ho chuki hai. History rewrite na karein, `revert` karein:

```bash
git revert a1b2c3d
git push
```

Revert ek nayi commit banata hai jo kharab commit ka asar khatam kar deti hai. Baad mein masla theek kar ke feature dobara la sakte hain. Agar pata hi nahi ke kharab commit kaun si hai, to agla hissa dekhein.

## Bug kis commit se aaya? git bisect

Pichle release mein sab theek tha, aaj bug hai, aur beech mein darjanon commits hain. Ek ek commit check karne ke bajaye `git bisect` har dafa beech wali commit par le jata hai, aur aap sirf batate hain ke wahan bug hai ya nahi. Har jawab par baaki commits aadhi reh jaati hain, is liye 100 commits mein bhi taqreeban 7 dafa check karna kaafi hota hai.

```bash
git status                 # pehle dekh lein ke koi uncommitted kaam to nahi
git bisect start
git bisect bad             # current commit mein bug hai
git bisect good v1.0.0     # is tag (ya commit hash) par sab theek tha
# Bisecting: 3 revisions left to test after this (roughly 2 steps)
```

Ab Git ne beech ki ek commit checkout kar di hai. App chala kar dekhein aur har dafa in mein se ek jawab dein:

```bash
git bisect good            # yahan bug nahi hai
git bisect bad             # yahan bug hai
git bisect skip            # ye commit check nahi ho sakti (maslan app chalti hi nahi)
```

Aakhir mein Git pehli kharab commit bata deta hai:

```text
63101fae1b85894d03b48a504c88228ca64a5d0d is the first bad commit
```

Us ki detail `git show <hash>` se dekhein, phir apni branch par wapas aa jayein. Ye na bhoolein, warna aap detached HEAD mein reh jayenge:

```bash
git bisect reset
```

**Automatic tareeqa:** agar koi command ya test hai jo bug hone par fail hota hai, to Git khud saari commits check kar leta hai. Command ka exit code `0` ho to commit "good" hai, `125` ho to skip, aur `1` se `127` tak koi aur number ho to "bad":

```bash
git bisect start HEAD v1.0.0      # pehle bad, phir good
git bisect run php artisan test --filter=CheckoutTest
git bisect reset
```

> 💡 **Tip:** Test bug ke baad likha hai to purani commits mein wo file maujood nahi hogi. Us surat mein test ya script ko repository se bahar rakhein aur wahan se chalayein, maslan `git bisect run sh ../check.sh`.

## reset --hard kar diya ya branch delete ho gayi

Ghabrayein nahi. Commits aam tor par abhi bhi maujood hain:

```bash
git reflog
# 4b5a6c7 HEAD@{1}: commit: Add invoice PDF   <- ye chahiye
git reset --hard 4b5a6c7          # current branch ko wapas wahan le jao
# ya delete hui branch dobara banao:
git branch feature/invoices 4b5a6c7
```

Detail ke liye [reflog section](06-undoing-changes.md#git-reflog-git-ki-black-box) dekhein. Yaad rahe: jo changes kabhi commit nahi hui thin, wo reflog mein bhi nahi hotin.

## Detached HEAD mein kaam kar liya

```text
You are in 'detached HEAD' state.
```

Aap kisi commit ya tag par gaye aur wahan commits bhi kar lin. Branch badalne se pehle un commits ko branch de dein:

```bash
git switch -c rescue-my-work
```

Agar branch pehle hi badal chuke hain to Git aap ko commit ka hash batata hai, ya `git reflog` mein mil jayega. Us hash se branch bana lein: `git branch rescue-my-work <hash>`.

## Merge ya rebase ke beech phans gaye

Terminal mein `(main|MERGING)` ya `(feature|REBASE 2/5)` jaisa kuch likha hai aur samajh nahi aa raha kya karein:

```bash
git status            # Git batata hai abhi kya chal raha hai aur agla qadam kya hai
git merge --abort     # merge cancel
git rebase --abort    # rebase cancel
```

Abort ke baad sab kuch merge/rebase se pehle wali haalat mein wapas aa jata hai.

## Lock file mein conflict

`composer.lock` ya `package-lock.json` mein conflict markers haath se theek karna mushkil aur khatarnaak hai, kyunke ye files hashes aur versions se bhari hoti hain. Behtar tareeqa: ek side ki lock file lein, phir apni branch mein jo dependency badli thi wo command dobara chalayein.

```bash
# Aap apni feature branch par hain aur `git merge main` mein conflict aaya.
# Yahan "theirs" = main, to main wali lock file lo:
git restore --theirs composer.lock
# Apni branch mein add kiya hua package dobara add karo, taake lock file update ho
composer require vendor/package-name
git add composer.lock composer.json
```

```bash
# Node project ke liye wahi idea
git restore --theirs package-lock.json
npm install
git add package-lock.json
```

Rebase ke dauraan `--ours` aur `--theirs` ulat jaate hain ([chapter 5](05-merge-conflicts.md#poori-file-ka-ek-side-chunna---ours-aur---theirs)), isliye pehle dekh lein ke kaun sa version kis ka hai.

## "Author identity unknown"

```text
Author identity unknown
*** Please tell me who you are.
```

Naam aur email set nahi hai ([chapter 1](01-introduction-and-setup.md#pehli-dafa-configuration-naam-aur-email)):

```bash
git config --global user.name "Ahmed Khan"
git config --global user.email "ahmed@example.com"
```

## "Permission denied (publickey)"

```text
git@github.com: Permission denied (publickey).
fatal: Could not read from remote repository.
```

GitHub aap ki SSH key nahi pehchanta. Check karein:

```bash
ssh -T git@github.com     # kya authentication kaam kar rahi hai?
ls ~/.ssh                 # kya id_ed25519 aur id_ed25519.pub maujood hain?
```

Key nahi hai ya GitHub par add nahi ki to [SSH setup](01-introduction-and-setup.md#github-ke-saath-ssh-key-setup) dobara karein. Ya remote URL ko HTTPS par badal dein (`git remote set-url origin https://github.com/username/repo.git`).

## "refusing to merge unrelated histories"

```text
fatal: refusing to merge unrelated histories
```

**Wajah:** aam tor par aap ne local project banaya aur GitHub par bhi README ke saath repository bana di. Dono ki history alag alag shuru hui. Agar aap ko yaqeen hai ke dono ko jorna sahi hai:

```bash
git pull --no-rebase origin main --allow-unrelated-histories
```

`--no-rebase` zaroori hai: naye Git versions mein is ke baghair pull "Need to specify how to reconcile divergent branches" par ruk jata hai ([upar dekhein](#pull-par-need-to-specify-how-to-reconcile-divergent-branches)), kyunke dono taraf alag commits hain. Agar dono taraf ek hi naam ki file hai (jaise `README.md`) to conflict aa sakta hai, use [chapter 5](05-merge-conflicts.md) ki tarah hal karein. Us ke baad `git push -u origin main` chalayein.

Aage ke liye: local project push karna ho to GitHub par **khaali** repository banayein.

## Bari file push nahi ho rahi

GitHub 100 MiB se bari files block karta hai (aur 50 MiB se bari files par warning deta hai). Videos, database dumps, zip files waghera Git mein nahi honi chahiye.

```bash
git rm --cached backup.sql
echo "*.sql" >> .gitignore
git commit --amend --no-edit       # agar wo aakhri commit mein add hui thi
```

Agar file purani commits mein hai to wo history mein reh jayegi aur push phir bhi fail hoga. Us surat mein history se nikalni paregi (upar [.env wala section](#ghalti-se-env-ya-password-commit-ho-gaya) dekhein). Agar bari files ko version control mein rakhna zaroori hai to [Git LFS](https://git-lfs.com/) use karein.

## Bina kuch badle saari files changed dikh rahi hain

`git status` mein bahut si files modified hain, lekin `git diff` mein ya to kuch nahi ya poori file badli hui dikhti hai. Do aam wajahein:

**Line endings (CRLF/LF):** Windows aur Mac/Linux ke beech. [Chapter 1](01-introduction-and-setup.md#kuch-aur-zaroori-settings) wali `core.autocrlf` setting karein. Team ke liye behtar hai ke repository mein ek `.gitattributes` file ho:

```gitattributes
* text=auto
```

**File permissions:** `git diff` mein `old mode 100644` / `new mode 100755` dikhe to file ki executable permission badli hai (aksar Windows/WSL ya shared drives par). Agar ye changes aap ke project ke liye maayne nahi rakhtin:

```bash
git config core.fileMode false
```

## "fatal: not a git repository"

```text
fatal: not a git repository (or any of the parent directories): .git
```

Aap kisi aise folder mein hain jo Git repository nahi. `pwd` se check karein ke aap sahi folder mein hain, `cd` se project folder mein jayein, ya agar naya project hai to `git init` karein.

---

[Home](../README.md#table-of-contents) | Pichla chapter: [Team Workflows](13-team-workflows.md) | Agla chapter: [Cheat Sheet](15-cheat-sheet.md)
