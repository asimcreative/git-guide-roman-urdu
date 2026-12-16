# 5. Git Merge Conflicts Resolve Karna: Step by Step (Roman Urdu)

"CONFLICT (content): Merge conflict in ..." dekh kar ghabrayein nahi. Conflict ka matlab sirf ye hai ke Git khud faisla nahi kar saka ke kaun si line rakhni hai, aur wo aap se pooch raha hai.

[Home](../README.md#table-of-contents) | Pichla chapter: [Merge vs Rebase](04-merge-vs-rebase.md) | Agla chapter: [Undoing Changes](06-undoing-changes.md)

## Is chapter mein

- [Conflict kyun hota hai?](#conflict-kyun-hota-hai)
- [Conflict markers ko samajhna](#conflict-markers-ko-samajhna)
- [Merge conflict resolve karne ke steps](#merge-conflict-resolve-karne-ke-steps)
- [Rebase ke dauraan conflict](#rebase-ke-dauraan-conflict)
- [Poori file ka ek side chunna: --ours aur --theirs](#poori-file-ka-ek-side-chunna---ours-aur---theirs)
- [Ghabra gaye? Abort karein](#ghabra-gaye-abort-karein)
- [VS Code mein conflicts](#vs-code-mein-conflicts)
- [Conflicts kam kaise karein](#conflicts-kam-kaise-karein)

---

## Conflict kyun hota hai?

Jab do branches ne **ek hi file ki ek hi jagah** ko alag alag tareeqay se badla ho, ya ek ne file edit ki aur doosre ne delete kar di, to Git ko nahi pata ke kaun sahi hai. Alag files ya ek file ki alag jagahon par changes Git khud mila leta hai.

Example: aap ne `main` par price `1500` kiya aur aap ke teammate ne `feature/sale` par usi line ko `1200` kar diya. Merge karne par:

```bash
git merge feature/sale
# Auto-merging config/prices.php
# CONFLICT (content): Merge conflict in config/prices.php
# Automatic merge failed; fix conflicts and then commit the result.
```

## Conflict markers ko samajhna

Conflict wali file kholein to kuch aisa nazar aayega:

```text
<<<<<<< HEAD
'tshirt' => 1500,
=======
'tshirt' => 1200,
>>>>>>> feature/sale
```

| Hissa | Matlab |
| --- | --- |
| `<<<<<<< HEAD` se `=======` tak | Aap ki **current** branch ka version (jis par aap khade hain) |
| `=======` se `>>>>>>> feature/sale` tak | Jo branch aap merge kar rahe hain, us ka version |

Aap ka kaam: in teeno marker lines ko hatana aur jo code sahi hai wo rakhna. Wo ek side ho sakta hai, doosri side, ya dono ka mix.

```php
'tshirt' => 1200,
```

> 💡 **Tip:** Ye setting conflict mein ek teesra hissa bhi dikhati hai: dono changes se **pehle** asal code kya tha. Is se samajhna bahut aasaan ho jata hai.
>
> ```bash
> git config --global merge.conflictStyle zdiff3
> ```
>
> `zdiff3` Git 2.35 ya naye version mein hai. Purane version mein `diff3` use karein.

## Merge conflict resolve karne ke steps

**Step 1:** Dekhein kaun si files mein conflict hai:

```bash
git status
# both modified:   config/prices.php
```

**Step 2:** Har file kholein, markers dhoondein (`<<<<<<<`), sahi code rakhein aur markers hata dein.

**Step 3:** Code chala kar ya tests chala kar check karein ke sab theek hai.

**Step 4:** Resolved file ko stage karein:

```bash
git add config/prices.php
```

**Step 5:** Merge mukammal karein:

```bash
git commit
```

Git merge commit ka message pehle se likh deta hai, aap use waise hi save kar sakte hain.

> ⚠️ **Warning:** Commit se pehle check kar lein ke koi `<<<<<<<` ya `>>>>>>>` reh to nahi gaya. `git add` ke baad ye command staged changes mein bache hue conflict markers dhoond kar batati hai:
>
> ```bash
> git diff --cached --check
> ```

## Rebase ke dauraan conflict

Rebase mein commits ek ek kar ke lagti hain, isliye conflict har commit par alag aa sakta hai. Steps wahi hain, bas aakhir mein `commit` ke bajaye `continue`:

```bash
git status                  # conflict wali files dekho
# files theek karo
git add config/prices.php
git rebase --continue       # agli commit par jao
```

Ye tab tak dohrayein jab tak rebase mukammal na ho jaye.

## Poori file ka ek side chunna: --ours aur --theirs

Kabhi poori file mein ek hi side chahiye hoti hai (jaise build tool se bani hui file). Line by line edit karne ke bajaye:

```bash
git restore --ours config/prices.php     # current branch (HEAD) wala version
git restore --theirs config/prices.php   # merge ho rahi branch wala version
git add config/prices.php
```

Purana tareeqa bhi kaam karta hai: `git checkout --ours config/prices.php`.

> ⚠️ **Warning:** **Rebase ke dauraan `ours` aur `theirs` ulat jaate hain!** Rebase mein Git aap ki commits ko `main` ke upar dobara lagata hai, to us waqt "ours" ka matlab `main` (jis par lagaya ja raha hai) hota hai aur "theirs" ka matlab **aap ki apni commit**. Shak ho to file khol kar dekh lein, andaze se na chalein.

## Ghabra gaye? Abort karein

Agar conflicts bahut zyada hain ya samajh nahi aa raha, to koi masla nahi. Sab kuch waisa hi wapas ho jayega jaisa merge/rebase se pehle tha:

```bash
git merge --abort
git rebase --abort
git cherry-pick --abort
```

Phir aaram se teammate se baat karein ke kis ne kya badla tha.

## VS Code mein conflicts

VS Code conflict wali file mein har conflict ke upar buttons dikhata hai: **Accept Current Change**, **Accept Incoming Change**, **Accept Both Changes** aur **Compare Changes**. Is ke ilawa ek **merge editor** bhi hai jo dono sides aur nateeja alag panes mein dikhata hai. Beginners ke liye ye sab se aasaan tareeqa hai.

Yaad rakhein: "Current" = HEAD (aap ki branch), "Incoming" = jo merge ho raha hai. Rebase mein ye bhi ulat jaata hai, upar wali warning dekhein.

## Conflicts kam kaise karein

- **Branches chhoti rakhein.** Do hafte purani branch mein conflicts ka khatra do din purani branch se kahin zyada hai.
- **Roz `main` se sync karein:** `git fetch` aur phir apni branch par `git rebase origin/main` (ya merge).
- **Formatting alag commit mein karein.** Poori file ko reformat karna aur feature ek hi commit mein karne se har doosri branch ke saath conflict hoga. Formatter (Prettier, Pint waghera) team mein sab ke liye ek jaisa setup karein.
- **Team se baat karein.** Agar do log ek hi file par bara kaam kar rahe hain, to pehle se tay kar lein.
- **Lock files** (`package-lock.json`, `composer.lock`) mein conflict aaye to markers haath se theek karne ke bajaye ek side le kar dependency command dobara chalana aam tor par zyada mehfooz hai. Is ka tareeqa [chapter 14](14-common-mistakes.md#lock-file-mein-conflict) mein hai.

---

[Home](../README.md#table-of-contents) | Pichla chapter: [Merge vs Rebase](04-merge-vs-rebase.md) | Agla chapter: [Undoing Changes](06-undoing-changes.md)
