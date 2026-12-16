# 13. Team Ke Saath Git Workflows: GitHub Flow, Git Flow, Trunk-Based (Roman Urdu)

Akele kaam karte hue Git ka koi bhi tareeqa chal jata hai. Team mein kaam shuru hote hi zaroori hai ke sab ek hi tareeqay par chalein: branches kaise banengi, code `main` mein kaise jayega, aur release kaise hogi.

[Home](../README.md#table-of-contents) | Pichla chapter: [Commit Messages](12-commit-messages.md) | Agla chapter: [Common Mistakes](14-common-mistakes.md)

## Is chapter mein

- [GitHub Flow: sab se aasaan](#github-flow-sab-se-aasaan)
- [Git Flow: scheduled releases ke liye](#git-flow-scheduled-releases-ke-liye)
- [Trunk-based development](#trunk-based-development)
- [Kaun sa workflow chunein?](#kaun-sa-workflow-chunein)
- [Branch protection](#branch-protection)
- [Team ke liye roz ki achhi aadatein](#team-ke-liye-roz-ki-achhi-aadatein)
- [Chhoti team ke liye tayyar setup](#chhoti-team-ke-liye-tayyar-setup)

---

## GitHub Flow: sab se aasaan

Sirf ek lambi chalne wali branch: **`main`**, jo hamesha deploy hone ke qabil hoti hai. Har kaam ke liye `main` se chhoti branch, aur pull request ke zariye wapas `main` mein.

```text
main:      o-----o-----------o-----------o----->
            \               /           /
feature/a:   o---o---o-----              /
                  \                     /
fix/b:             o---o---------------
```

Steps:

1. `main` se branch banao (`feature/...`, `fix/...`).
2. Commits karo aur branch push karo.
3. Pull request kholo, review karwao, automated tests chalne do.
4. Approve hone par `main` mein merge karo.
5. `main` deploy karo (aksar khud-ba-khud).

```bash
git switch main && git pull
git switch -c feature/order-tracking
# ... kaam + commits ...
git push -u origin feature/order-tracking
# GitHub par PR -> review -> merge
```

**Kis ke liye achha:** web apps, SaaS, websites, jahan aap din mein kayi dafa deploy kar sakte hain. Zyada tar chhoti teams aur freelancers ke liye ye best shuruaat hai.

## Git Flow: scheduled releases ke liye

Git Flow mein zyada branches hoti hain:

| Branch | Kaam |
| --- | --- |
| `main` | Sirf released, production code. Har release par tag |
| `develop` | Agle release ke liye integration branch |
| `feature/*` | `develop` se nikalti hain, wapas `develop` mein |
| `release/*` | Release ki tayyari (version bump, aakhri fixes), phir `main` aur `develop` dono mein merge |
| `hotfix/*` | Production ka urgent fix, `main` se nikalti hai, `main` aur `develop` dono mein merge |

```bash
git switch develop
git switch -c feature/loyalty-points
# ... kaam ...
# PR: feature/loyalty-points -> develop

# Release ka waqt
git switch -c release/2.3.0 develop
# version bump, aakhri fixes
# PR: release/2.3.0 -> main, phir main par tag v2.3.0, phir main ko develop mein merge
```

**Kis ke liye achha:** jahan releases scheduled hoti hain aur ek waqt mein kayi versions support karne parte hain, jaise mobile apps (app store review), desktop software ya libraries. Web apps ke liye ye aksar zaroorat se zyada pecheeda hai.

## Trunk-based development

Sab developers seedha `main` (trunk) par, ya **bahut** chhoti branches (ek do din ki) se, baar baar merge karte hain. Adhoora feature users se chhupane ke liye **feature flags** use hote hain (code `main` mein hai, lekin setting se band hai).

**Kis ke liye achha:** experienced teams jin ke paas achhe automated tests aur CI hon. Merge conflicts sab se kam hote hain kyunke koi branch purani nahi hoti.

## Kaun sa workflow chunein?

| Aap ki situation | Recommendation |
| --- | --- |
| Akele freelancer, client projects | GitHub Flow (ya seedha `main` + tags) |
| 2 se 10 developers, web app / website | **GitHub Flow** |
| Mobile app ya versioned product, scheduled releases | Git Flow (ya GitHub Flow + release tags) |
| Bari team, mazboot tests aur CI | Trunk-based development |

Shak ho to **GitHub Flow** se shuru karein. Zaroorat parne par baad mein `develop` ya release branches add karna aasaan hai.

## Branch protection

GitHub par repository ki **Settings > Branches** (ya **Rules > Rulesets**) mein `main` ke liye rules lagayein. Aam tor par ye options use hote hain:

- **Require a pull request before merging:** koi bhi seedha `main` par push nahi kar sakta.
- **Require approvals:** kam az kam ek reviewer ki approval zaroori.
- **Require status checks to pass:** tests fail hon to merge ka button band.
- **Block force pushes** aur branch **deletion** se bachao.

Isse ghalti se `main` par push, force push ya bina review ke code jaane ka khatra khatam ho jata hai.

> 💡 **Tip:** Private repositories par kuch protection features ke liye GitHub ka paid plan zaroori ho sakta hai. Apne plan mein dastiyab options GitHub ki documentation mein check kar lein.

## Team ke liye roz ki achhi aadatein

- **Din ki shuruaat:** `git switch main && git pull`, phir apni branch ko update karein.
- **Branches chhoti aur kam umar ki:** ek branch, ek kaam, zyada se zyada kuch din.
- **Baar baar push karein:** aap ka laptop kharab ho jaye to kaam GitHub par mehfooz rahe.
- **Shared branches par history rewrite nahi:** `main`/`develop` par na rebase, na force push.
- **Har PR review se guzre**, chahe chhota sa ho.
- **Commit messages aur branch names ka ek standard** ([chapter 12](12-commit-messages.md), [branch naming](03-branches.md#branch-naming-conventions)).
- **Releases par tags lagayein** ([chapter 8](08-tags-and-releases.md)) taake pata ho production par kaun sa version hai.
- **Secrets kabhi commit nahi** ([chapter 11](11-gitignore.md)).

## Chhoti team ke liye tayyar setup

Ek software house ya 3-4 developers ki team ke liye ek simple aur kaam ka setup:

1. `main` = production. Branch protection: PR zaroori, 1 approval, tests pass.
2. Har task ke liye `feature/<short-name>` ya `fix/<short-name>` branch.
3. Conventional Commits style messages.
4. PRs **Squash and merge** se, taake `main` par har feature ek saaf commit ho.
5. Har production deploy par tag: `v1.4.0`, `v1.4.1`, aur GitHub Release mein short notes.
6. Hotfix: `main` se `hotfix/...` branch, PR, merge, naya patch tag.

---

[Home](../README.md#table-of-contents) | Pichla chapter: [Commit Messages](12-commit-messages.md) | Agla chapter: [Common Mistakes](14-common-mistakes.md)
