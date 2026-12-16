# 10. GitHub Pull Requests: Banana, Review aur Merge Karna (Roman Urdu)

**Pull request (PR)** GitHub par ek darkhwast hai: "meri branch ki changes dekh lein aur `main` mein shamil kar lein." Team work ka asal markaz PR hi hai: yahan code review hota hai, discussion hoti hai, aur automated checks chalte hain.

[Home](../README.md#table-of-contents) | Pichla chapter: [Remotes](09-remotes.md) | Agla chapter: [.gitignore](11-gitignore.md)

## Is chapter mein

- [PR ka poora flow](#pr-ka-poora-flow)
- [Step by step: pehla pull request](#step-by-step-pehla-pull-request)
- [Achhi PR description kaise likhein](#achhi-pr-description-kaise-likhein)
- [Issues ko PR se link karna](#issues-ko-pr-se-link-karna)
- [Review ke baad changes karna](#review-ke-baad-changes-karna)
- [Merge ke teen tareeqay](#merge-ke-teen-tareeqay)
- [Merge ke baad safai](#merge-ke-baad-safai)
- [Code review: achhe reviewer kaise banein](#code-review-achhe-reviewer-kaise-banein)
- [Open source mein PR (fork se)](#open-source-mein-pr-fork-se)
- [GitHub CLI se PR](#github-cli-se-pr)

---

## PR ka poora flow

```text
main se branch banao -> kaam + commits -> branch push -> PR kholo
   -> review + discussion -> changes (agar maangi jayein) -> approve -> merge -> branch delete
```

## Step by step: pehla pull request

**1. Latest `main` se branch banayein:**

```bash
git switch main
git pull
git switch -c feature/whatsapp-button
```

**2. Kaam karein aur commits banayein:**

```bash
git add .
git commit -m "Add floating WhatsApp button on product pages"
```

**3. Branch GitHub par push karein:**

```bash
git push -u origin feature/whatsapp-button
```

**4. PR kholein:** Push ke baad GitHub repository page par ek peeli patti mein **Compare & pull request** button nazar aata hai. Ya **Pull requests > New pull request** mein jaa kar `base: main` aur `compare: feature/whatsapp-button` chunein.

**5. Title aur description likhein**, reviewers chunein, aur **Create pull request** dabayein. Agar kaam abhi adhoora hai lekin feedback chahiye, to button ke saath wale arrow se **Create draft pull request** chunein. Draft PR tab tak merge nahi ho sakta jab tak aap use "Ready for review" na karein.

## Achhi PR description kaise likhein

Reviewer ka waqt bachayein. Ek achhi description mein ye hota hai:

```markdown
## Kya badla
Product pages par neeche daayein kone mein WhatsApp button add kiya. Click karne par
product ke naam ke saath pehle se likha message khulta hai.

## Kyun
Zyada tar customers order se pehle WhatsApp par sawal poochte hain (issue #42).

## Kaise test karein
1. `npm run dev` chalayein
2. Koi bhi product page kholein
3. Button par click karein, WhatsApp mein product ka naam aana chahiye

## Screenshots
(mobile aur desktop ki tasveerein)

Closes #42
```

> 💡 **Tip:** PR chhote rakhein. 200 lines ka PR dhyan se review hota hai, 2000 lines ke PR par aksar bas "Looks good" likh diya jata hai. Bara feature ho to kayi chhote PRs mein todein.

## Issues ko PR se link karna

PR description (ya commit message) mein ye keywords issue number ke saath likhein to PR **default branch** mein merge hote hi issue khud band ho jata hai:

`close`, `closes`, `closed`, `fix`, `fixes`, `fixed`, `resolve`, `resolves`, `resolved`

```text
Fixes #42
Closes #42, closes #57
```

## Review ke baad changes karna

Reviewer ne changes maangi? Usi branch par commits karein aur push kar dein. PR khud update ho jata hai, naya PR banane ki zaroorat nahi:

```bash
git add .
git commit -m "Hide WhatsApp button on checkout page"
git push
```

Agar `main` aage nikal gaya hai aur aap ki branch ko update karna hai:

```bash
git fetch origin
git rebase origin/main
git push --force-with-lease      # rebase ke baad zaroori, sirf apni branch par
```

Ya agar team rebase pasand nahi karti to `git merge origin/main` aur normal `git push`.

## Merge ke teen tareeqay

GitHub par PR ke **Merge** button ke saath teen options hote hain (repository settings mein admin inhein on/off kar sakta hai):

| Option | Kya hota hai | Kab achha hai |
| --- | --- | --- |
| **Create a merge commit** | Branch ki saari commits + ek merge commit | Jab har commit ki history rakhni ho |
| **Squash and merge** | Saari commits mil kar `main` par **ek** commit | Jab branch mein bahut "wip"/"fix" commits hon, `main` ki history saaf rakhni ho |
| **Rebase and merge** | Har commit alag alag `main` par, merge commit ke baghair | Jab commits pehle se saaf hon aur seedhi history chahiye |

Bahut si teams default ke tor par **Squash and merge** use karti hain, kyunke `main` par har PR ek saaf commit ban jata hai.

## Merge ke baad safai

GitHub PR page par merge ke baad **Delete branch** button aata hai. Remote branch wahan se delete karein, phir local:

```bash
git switch main
git pull
git branch -d feature/whatsapp-button
git fetch --prune
```

Squash merge ke baad `-d` mana kar sakta hai ([chapter 4](04-merge-vs-rebase.md#squash-merge) mein wajah hai). Agar confirm hai ke PR merge ho chuka hai to `-D` use karein.

## Code review: achhe reviewer kaise banein

- **Code ko review karein, insaan ko nahi.** "Ye function bahut lamba ho gaya hai" theek hai, "tum ne phir ghalat likha" nahi.
- **Wajah batayein:** "Yahan `findOrFail` behtar hai, warna record na milne par null error aayega."
- **Sawal poochein:** "Kya ye empty cart par bhi chalega?" aksar hukum dene se behtar kaam karta hai.
- **Chhoti cheezon ko "nit:" likhein** taake pata chale ke ye zaroori nahi, bas suggestion hai.
- **Achhi cheez ki tareef bhi karein.**
- **Jaldi review karein.** Do din se pending PR poori team ko rok deta hai.

GitHub par review ke teen nateeje hote hain: **Comment** (sirf raaye), **Approve** (merge ke liye tayyar), **Request changes** (pehle ye theek karein).

## Open source mein PR (fork se)

Jis repository mein aap ko push ki ijazat nahi, us mein contribute karne ka tareeqa:

1. GitHub par repository **Fork** karein.
2. Apna fork clone karein aur asal repo ko `upstream` add karein ([chapter 9](09-remotes.md#fork-ke-saath-kaam-origin-aur-upstream)).
3. Nayi branch par kaam karein aur **apne fork** (`origin`) par push karein.
4. GitHub par apne fork se asal repository ki taraf PR kholein.

```bash
git switch -c fix/typo-in-readme
git commit -am "Fix typo in installation steps"
git push -u origin fix/typo-in-readme
```

Pehle project ki `CONTRIBUTING.md` file zaroor parhein, us mein project ke apne usool hote hain.

## GitHub CLI se PR

[GitHub CLI](https://cli.github.com/) (`gh`) install ho to terminal se hi PR ka kaam ho jata hai:

```bash
gh auth login                    # ek dafa login
gh pr create --fill              # commits se title/description bhar kar PR kholo
gh pr create --draft             # draft PR
gh pr list                       # open PRs
gh pr checkout 42                # PR #42 ki branch local par lao (review ke liye)
gh pr view --web                 # current branch ka PR browser mein kholo
```

---

[Home](../README.md#table-of-contents) | Pichla chapter: [Remotes](09-remotes.md) | Agla chapter: [.gitignore](11-gitignore.md)
