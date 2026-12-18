# 4. Git Merge vs Rebase: Farq, Kab Kya Use Karein (Roman Urdu)

Branch par kaam khatam ho gaya, ab use `main` mein kaise laayein? Do tareeqay hain: **merge** aur **rebase**. Dono ka nateeja (final code) ek jaisa hota hai, farq sirf history ki shakal mein hai.

[Home](../README.md#table-of-contents) | Pichla chapter: [Branches](03-branches.md) | Agla chapter: [Merge Conflicts](05-merge-conflicts.md)

## Is chapter mein

- [git merge](#git-merge)
- [Fast-forward merge aur merge commit](#fast-forward-merge-aur-merge-commit)
- [git rebase](#git-rebase)
- [Rebase ka sunehri usool](#rebase-ka-sunehri-usool)
- [git pull --rebase](#git-pull---rebase)
- [Interactive rebase: commits saaf karna](#interactive-rebase-commits-saaf-karna)
- [Squash merge](#squash-merge)
- [Merge ya rebase: kab kya?](#merge-ya-rebase-kab-kya)

---

## git merge

Merge doosri branch ki changes ko current branch mein mila deta hai. Pehle us branch par jayein jis **mein** changes laani hain:

```bash
git switch main
git merge feature/cart
```

Ab `feature/cart` ki saari commits `main` mein aa gayin.

## Fast-forward merge aur merge commit

**Fast-forward:** Agar `main` par branch banne ke baad koi naya commit nahi hua, to Git bas `main` ka label aage khiska deta hai. Koi naya commit nahi banta.

```text
Pehle:   main: A---B          feature: A---B---C---D
Baad:    main: A---B---C---D
```

**Merge commit (3-way merge):** Agar dono branches par alag alag commits hue hain, to Git ek naya "merge commit" banata hai jis ke do parents hote hain.

```text
Pehle:
          C---D   feature
         /
    A---B---E---F   main

Baad (git merge feature):
          C---D
         /     \
    A---B---E---F---M   main
```

Agar aap chahte hain ke fast-forward mumkin hone par bhi merge commit bane (taake history mein dikhe ke ye kaam ek feature branch se aaya tha):

```bash
git merge --no-ff feature/cart
```

## git rebase

Rebase aap ki branch ki commits ko utha kar doosri branch ke **sab se naye commit ke upar dobara** laga deta hai. Nateeja: history seedhi line ban jati hai, merge commit nahi hota.

```bash
git switch feature/cart
git rebase main
```

```text
Pehle:
          C---D   feature
         /
    A---B---E---F   main

git rebase main ke baad:
                  C'---D'   feature
                 /
    A---B---E---F   main
```

Dhyan dein: `C'` aur `D'` **nayi** commits hain. Code wahi hai, lekin un ke hash badal gaye hain, kyunke un ka parent badal gaya. Ab `main` par fast-forward merge ho sakta hai:

```bash
git switch main
git merge feature/cart     # fast-forward, seedhi history
```

Rebase ke dauraan conflict aaye to (detail [agle chapter](05-merge-conflicts.md) mein):

```bash
git rebase --continue    # conflict theek kar ke aage barho
git rebase --skip        # ye commit chhor do
git rebase --abort       # sab cancel, rebase se pehle wali haalat mein wapas
```

## Rebase ka sunehri usool

> ⚠️ **Warning:** Jo commits doosre log already use kar rahe hain (yaani jo shared branch par push ho chuki hain, jaise `main` ya `develop`), un ko **kabhi rebase na karein.**

Wajah: rebase commits ke hash badal deta hai. Aap ke teammates ke paas purani commits hain aur aap ke paas nayi. Jab wo pull karenge to duplicate commits aur ajeeb conflicts ka mela lag jayega.

Rebase sirf apni **private / apni feature branch** par karein. Agar aap apni feature branch pehle push kar chuke hain aur ab rebase kiya hai, to normal push reject hoga. Us waqt force push karna parega, lekin hamesha safe wala:

```bash
git push --force-with-lease
```

`--force-with-lease` sirf tab overwrite karta hai jab remote branch wahi ho jo aap ne aakhri dafa dekhi thi. Agar beech mein kisi aur ne push kar diya hai to ye ruk jata hai. Saada `--force` bina dekhe doosre ka kaam mita sakta hai.

## git pull --rebase

`git pull` asal mein do kaam karta hai: `git fetch` aur phir `git merge`. Agar aap aur aap ke teammate ne ek hi branch par kaam kiya hai, to har pull par ek faltu sa merge commit ban jata hai ("Merge branch 'main' of github.com:..."). Git ke naye versions mein, agar aap ne pull ka tareeqa set nahi kiya, to merge commit ki jagah ye error aata hai: "Need to specify how to reconcile divergent branches" ([chapter 14](14-common-mistakes.md#pull-par-need-to-specify-how-to-reconcile-divergent-branches)).

Is se bachne ke liye pull ke saath rebase karein:

```bash
git pull --rebase
```

Ya hamesha ke liye ye default bana dein:

```bash
git config --global pull.rebase true
```

Ye safe hai, kyunke yahan sirf aap ki **local, abhi tak push na hui** commits rebase hoti hain.

## Interactive rebase: commits saaf karna

PR bhejne se pehle apni branch ki commits saaf karna chahte hain? Jaise "fix typo", "fix typo again", "wip" waghera ko ek commit mein milana? Interactive rebase is ka hal hai:

```bash
git rebase -i HEAD~4      # aakhri 4 commits edit karo
git rebase -i main        # main se ab tak ki saari commits
```

Editor mein kuch aisa khulega:

```text
pick 1a2b3c4 Add cart page
pick 5d6e7f8 wip
pick 9a8b7c6 fix typo
pick 3c4d5e6 Add cart total calculation
```

Har line ke shuru mein lafz badal kar batayein ke us commit ke saath kya karna hai:

| Command | Matlab |
| --- | --- |
| `pick` | Commit ko waise hi rakho |
| `reword` | Commit rakho, lekin message badlo |
| `squash` | Pichli commit mein mila do, dono messages jor kar edit karne do |
| `fixup` | Pichli commit mein mila do, is ka message phenk do |
| `drop` | Commit hata do |

Lines ka order badal kar commits ka order bhi badal sakte hain. File save kar ke band karein, Git baaki kaam kar dega.

> ⚠️ **Warning:** Interactive rebase bhi history rewrite karta hai. Wahi usool: sirf un commits par jo shared branch par nahi hain.

## Squash merge

Squash merge poori branch ki saari commits ko ek single commit bana kar `main` mein daal deta hai:

```bash
git switch main
git merge --squash feature/cart
git commit -m "Add shopping cart"
```

GitHub par pull request merge karte waqt bhi "Squash and merge" ka option hota hai ([chapter 10](10-pull-requests.md)). Is ke baad `git branch -d` shayad shikayat kare ke branch merge nahi hui, kyunke Git ko asal commits `main` mein nazar nahi aatin. Us surat mein, jab confirm ho ke kaam `main` mein aa chuka hai, `-D` se delete karein.

## Merge ya rebase: kab kya?

| Situation | Behtar option |
| --- | --- |
| Apni local feature branch ko `main` ki nayi changes ke saath update karna | `git rebase main` (ya merge, agar team ki policy ho) |
| Teammate ke saath shared branch se latest code lena | `git pull --rebase` |
| Feature branch ko `main` mein laana | Pull request ke zariye merge (merge commit ya squash) |
| Branch jo doosre log use kar rahe hain | **Sirf merge**, rebase nahi |
| PR se pehle "wip" commits saaf karna | `git rebase -i` |

Short mein: **rebase apni private history saaf aur seedhi rakhne ke liye, merge shared history jorne ke liye.** Sab se zaroori ye hai ke team ek tareeqa tay kar le aur sab usi par chalein.

---

[Home](../README.md#table-of-contents) | Pichla chapter: [Branches](03-branches.md) | Agla chapter: [Merge Conflicts](05-merge-conflicts.md)
