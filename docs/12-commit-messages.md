# 12. Achhe Commit Messages Kaise Likhein: Conventional Commits (Roman Urdu)

Commit message aap ke future ke liye ek note hai, aur aap ki team ke liye bhi. Chhe mahine baad jab koi bug dhoond raha hoga, `"changes"` ya `"fix"` jaisa message kisi kaam ka nahi hoga.

[Home](../README.md#table-of-contents) | Pichla chapter: [.gitignore](11-gitignore.md) | Agla chapter: [Team Workflows](13-team-workflows.md)

## Is chapter mein

- [Bure vs achhe commit messages](#bure-vs-achhe-commit-messages)
- [Commit message ka structure](#commit-message-ka-structure)
- [Saat aasaan usool](#saat-aasaan-usool)
- [Conventional Commits](#conventional-commits)
- [Breaking changes](#breaking-changes)
- [Atomic commits: ek commit, ek kaam](#atomic-commits-ek-commit-ek-kaam)
- [Lamba message editor mein likhna](#lamba-message-editor-mein-likhna)

---

## Bure vs achhe commit messages

| ❌ Bura | ✅ Achha |
| --- | --- |
| `fix` | `Fix cart total when a coupon is removed` |
| `changes` | `Add CSV export to the orders page` |
| `wip` | `Validate phone numbers on the signup form` |
| `asdfgh` | `Update Laravel to 12.x` |
| `fixed bug that client reported yesterday on whatsapp` | `Fix 500 error on checkout for guest users` |
| `final changes 2` | `Remove unused jQuery plugins` |

Achha message parh kar bina code dekhe samajh aa jata hai ke commit **kya** karta hai.

## Commit message ka structure

```text
Short summary in one line (50 characters ke qareeb)

Khaali line ke baad body: KYA badla aur KYUN badla. Har line
taqreeban 72 characters par tor dein. Body har commit mein
zaroori nahi, lekin jab change ki wajah wazeh na ho to zaroor
likhein.

Refs #42
```

- **Pehli line (subject):** chhoti summary. `git log --oneline` aur GitHub par yahi dikhti hai.
- **Khaali line:** subject aur body ke beech zaroori hai.
- **Body (optional):** detail, khaas tor par *kyun*. Code khud batata hai ke *kya* hua, wajah sirf message bata sakta hai.
- **Footer (optional):** issue references, breaking changes.

## Saat aasaan usool

1. Subject aur body ke beech **khaali line** chhorein.
2. Subject **chhota** rakhein, 50 characters ke aas paas (72 se zyada bilkul nahi).
3. Subject ka pehla lafz **capital** (ya Conventional Commits ka type, neeche dekhein).
4. Subject ke aakhir mein **full stop na lagayein**.
5. **Imperative mood** mein likhein, jaise hukum de rahe hon: `Add`, `Fix`, `Remove`, `Update`. `Added`/`Fixes`/`Adding` nahi. Asaan test: "If applied, this commit will ___" ke khaali jagah mein aap ka subject fit hona chahiye.
6. Body mein **kya aur kyun** batayein, *kaise* nahi (kaise code mein hai).
7. Message **English** mein likhna behtar hai, agar team ya project international hai. Roman Urdu ki team mein bhi aksar commit messages English mein hi rakhe jaate hain taake tools aur doosre developers samajh sakein.

## Conventional Commits

[Conventional Commits](https://www.conventionalcommits.org/) ek mashhoor standard hai jis mein har message ek **type** se shuru hota hai. Is se history parhna aasaan hota hai, aur tools in messages se khud changelog aur version numbers bana sakte hain.

```text
<type>(<optional scope>): <description>
```

Aam types (spec sirf `feat` aur `fix` ko lazmi define karta hai, baaki aam tor par istemal hone wali riwayat hai):

| Type | Kab use karein | Example |
| --- | --- | --- |
| `feat` | Naya feature | `feat(cart): add coupon codes` |
| `fix` | Bug fix | `fix(auth): redirect to intended page after login` |
| `docs` | Sirf documentation | `docs: add local setup steps to README` |
| `style` | Formatting, spaces (logic same) | `style: apply Pint formatting` |
| `refactor` | Code ki restructuring, behaviour same | `refactor(orders): extract PlaceOrder action` |
| `perf` | Performance behtar | `perf(products): eager load categories on listing` |
| `test` | Tests add/update | `test(checkout): cover guest checkout` |
| `build` | Build system, dependencies | `build: upgrade vite to v6` |
| `ci` | CI configuration | `ci: run tests on pull requests` |
| `chore` | Baaki maintenance kaam | `chore: remove unused config file` |

```bash
git commit -m "feat(payments): add JazzCash checkout option"
git commit -m "fix(invoice): round tax to two decimal places"
```

Conventional Commits mein type ke baad description aam tor par chhote huroof se shuru hoti hai. Team jo bhi style chune, sab us par chalein.

## Breaking changes

Agar change se purana code ya API toot jayega, to type ke baad `!` lagayein aur/ya footer mein `BREAKING CHANGE:` likhein:

```text
feat(api)!: return prices in paisa instead of rupees

BREAKING CHANGE: the `price` field in /api/v1/products is now an
integer amount in paisa. Divide by 100 to get rupees.
```

## Atomic commits: ek commit, ek kaam

Har commit mein **ek** logical change honi chahiye. "Fix login bug and add dark mode and update packages" teen alag commits hain.

Fayde:

- Agar dark mode mein masla nikle to sirf us ki commit `git revert` ho sakti hai, login fix ko chhede baghair.
- Review aur `git log` samajhna aasaan.
- [`git bisect`](14-common-mistakes.md#bug-kis-commit-se-aaya-git-bisect) (bug wali commit dhoondne ka tool) theek se kaam karta hai.

Ek file mein do alag kaam kar diye? `git add -p` se hissa hissa stage kar ke alag commits banayein:

```bash
git add -p app/Http/Controllers/CartController.php
git commit -m "fix(cart): prevent negative quantities"
git add -p app/Http/Controllers/CartController.php
git commit -m "refactor(cart): rename calculate() to total()"
```

## Lamba message editor mein likhna

`-m` ek line ke liye theek hai. Body ke saath message likhna ho to sirf `git commit` chalayein, Git aap ka editor khol dega ([chapter 1](01-introduction-and-setup.md#kuch-aur-zaroori-settings) mein editor set karna dekhein).

Terminal mein hi do `-m` de kar bhi subject aur body likh sakte hain. Har `-m` alag paragraph banta hai:

```bash
git commit -m "fix(checkout): handle expired coupons" -m "Expired coupons were silently ignored, so customers saw the full price without any message. Now the coupon field shows an error."
```

---

[Home](../README.md#table-of-contents) | Pichla chapter: [.gitignore](11-gitignore.md) | Agla chapter: [Team Workflows](13-team-workflows.md)
