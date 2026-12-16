# 3. Git Branches: switch, checkout, branch banana aur delete karna (Roman Urdu)

Branch Git ki sab se taqatwar cheez hai. Is ki madad se aap naya feature alag jagah bana sakte hain, aur jab tak wo tayyar na ho, `main` branch ka code bilkul safe rehta hai.

[Home](../README.md#table-of-contents) | Pichla chapter: [Basic Workflow](02-basic-workflow.md) | Agla chapter: [Merge vs Rebase](04-merge-vs-rebase.md)

## Is chapter mein

- [Branch asal mein kya hai?](#branch-asal-mein-kya-hai)
- [Branches dekhna](#branches-dekhna)
- [Nayi branch banana aur us par jana: git switch](#nayi-branch-banana-aur-us-par-jana-git-switch)
- [git checkout: purana tareeqa](#git-checkout-purana-tareeqa)
- [Branch ka naam badalna](#branch-ka-naam-badalna)
- [Branch delete karna](#branch-delete-karna)
- [HEAD aur detached HEAD](#head-aur-detached-head)
- [Branch naming conventions](#branch-naming-conventions)

---

## Branch asal mein kya hai?

Branch sirf ek **pointer** (label) hai jo kisi ek commit ki taraf ishara karta hai. Jab aap us branch par naya commit karte hain, label khud aage barh jata hai.

```text
main:            A---B---C
                          \
feature/cart:              D---E
```

Yahan `main` commit `C` par hai, aur `feature/cart` branch ne `C` se nikal kar do commits (`D`, `E`) banaye hain. `main` ko in se koi farq nahi para.

Kyunke branch sirf ek chhota sa pointer hai, branch banana bahut tez aur sasta hai. Isliye har feature ya bug fix ke liye alag branch banana achhi aadat hai.

## Branches dekhna

```bash
git branch          # local branches, current branch ke aage * hoga
git branch -a       # local + remote branches
git branch -vv      # har branch ka aakhri commit aur remote tracking info
```

## Nayi branch banana aur us par jana: git switch

Git 2.23 mein `git switch` aayi, jo sirf branches badalne ke liye hai, isliye samajhna aasaan hai.

```bash
git switch -c feature/cart     # nayi branch banao aur us par chale jao
git switch main                # wapas main par
git switch -                   # pichli branch par wapas (toggle)
```

Sirf branch banani ho, us par jana na ho:

```bash
git branch feature/cart
```

Kisi khaas commit ya branch se nayi branch nikalni ho:

```bash
git switch -c hotfix/login-error main
git switch -c experiment a1b2c3d
```

Remote par maujood branch (jo kisi teammate ne push ki) par kaam shuru karna:

```bash
git fetch
git switch feature/invoices    # agar origin/feature/invoices maujood hai to Git khud tracking branch bana deta hai
```

> 💡 **Tip:** Branch switch karne se pehle apni changes commit kar lein ya [stash](07-stash.md) kar lein. Agar uncommitted changes nayi branch ki files se takrati hain, to Git switch karne se mana kar dega (aur ye achhi baat hai, is se aap ka kaam zaya nahi hota).

## git checkout: purana tareeqa

Purane tutorials aur Stack Overflow answers mein aap ko `git checkout` har jagah milega. Ye ab bhi kaam karti hai. Masla ye tha ke ye ek hi command do bilkul alag kaam karti thi: branch badalna aur files restore karna. Isi liye Git ne `switch` aur `restore` alag kar diye.

| Kaam | Naya tareeqa | Purana tareeqa |
| --- | --- | --- |
| Branch par jana | `git switch main` | `git checkout main` |
| Nayi branch bana kar jana | `git switch -c feature/x` | `git checkout -b feature/x` |
| File ki changes discard karna | `git restore app.php` | `git checkout -- app.php` |

```bash
git checkout main
git checkout -b feature/cart
```

Dono tareeqay sahi hain. Is guide mein hum naye tareeqay use karte hain, kyunke wo zyada wazeh hain.

## Branch ka naam badalna

```bash
git branch -m new-name                 # current branch ka naam badlo
git branch -m old-name new-name        # kisi aur branch ka naam badlo
```

Agar purane naam wali branch remote par push ho chuki hai, to nayi push karein aur purani delete karein:

```bash
git push -u origin new-name
git push origin --delete old-name
```

## Branch delete karna

```bash
git branch -d feature/cart     # safe delete: sirf tab jab branch merge ho chuki ho
git branch -D feature/cart     # force delete: merge na hui ho tab bhi
```

> ⚠️ **Warning:** `-D` un commits ko bhi chhod deta hai jo kahin merge nahi hue. Wo commits kuch arsay tak `git reflog` se wapas mil sakte hain ([chapter 6](06-undoing-changes.md#git-reflog-git-ki-black-box)), lekin aadat banayein ke pehle `-d` try karein.

Remote (GitHub) se branch delete karna:

```bash
git push origin --delete feature/cart
```

Jo branches remote par delete ho chuki hain, un ke purane references local se saaf karna:

```bash
git fetch --prune
```

## HEAD aur detached HEAD

**HEAD** ka matlab hai "aap is waqt kahan khade hain". Aam tor par HEAD kisi branch ki taraf point karta hai (jaise `main`).

Agar aap kisi branch ke bajaye seedha kisi commit par chale jayein, to Git kehta hai **"You are in 'detached HEAD' state"**:

```bash
git switch --detach a1b2c3d
# ya purana tareeqa:
git checkout a1b2c3d
```

Ye purana code dekhne ke liye theek hai. Lekin is haalat mein kiye gaye commits kisi branch par nahi hote, aur branch badalte hi "kho" sakte hain. Agar aap ne kuch kaam kar liya hai aur use rakhna hai, to foran branch bana lein:

```bash
git switch -c keep-my-experiment
```

## Branch naming conventions

Team mein ek jaisa naming pattern rakhein. Aam tor par ye prefixes use hote hain:

| Prefix | Kis liye | Example |
| --- | --- | --- |
| `feature/` | Naya feature | `feature/jazzcash-payment` |
| `fix/` ya `bugfix/` | Bug fix | `fix/cart-total-rounding` |
| `hotfix/` | Production ka urgent fix | `hotfix/login-500-error` |
| `chore/` | Dependencies, config, cleanup | `chore/upgrade-laravel` |
| `docs/` | Documentation | `docs/api-setup-guide` |

Achhe naam ke liye: chhote huroof (lowercase), alfaaz ke beech `-`, aur naam se samajh aaye ke branch kis kaam ki hai. Agar aap issue tracker use karte hain to issue number bhi daal sakte hain: `fix/142-cart-total`.

---

[Home](../README.md#table-of-contents) | Pichla chapter: [Basic Workflow](02-basic-workflow.md) | Agla chapter: [Merge vs Rebase](04-merge-vs-rebase.md)
