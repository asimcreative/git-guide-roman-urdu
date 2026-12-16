# 8. Git Tags aur GitHub Releases: Versions Mark Karna (Roman Urdu)

Jab aap project ka koi version client ko dete hain ya production par deploy karte hain, to us commit par ek **tag** laga dena chahiye, jaise `v1.0.0`. Baad mein kabhi bhi pata hoga ke version 1.0.0 mein exactly kya code tha.

[Home](../README.md#table-of-contents) | Pichla chapter: [Stash](07-stash.md) | Agla chapter: [Remotes](09-remotes.md)

## Is chapter mein

- [Tag kya hai? Branch se farq](#tag-kya-hai-branch-se-farq)
- [Lightweight vs annotated tags](#lightweight-vs-annotated-tags)
- [Tag banana](#tag-banana)
- [Tags dekhna](#tags-dekhna)
- [Tags GitHub par push karna](#tags-github-par-push-karna)
- [Tag delete karna](#tag-delete-karna)
- [Semantic Versioning: v1.2.3 ka matlab](#semantic-versioning-v123-ka-matlab)
- [GitHub Releases](#github-releases)

---

## Tag kya hai? Branch se farq

Tag bhi branch ki tarah ek commit ki taraf pointer hai, lekin ek bara farq hai: **branch aage barhti hai, tag hamesha ek hi commit par rehta hai.** `v1.0.0` aaj bhi wahi code hai aur paanch saal baad bhi wahi rahega.

## Lightweight vs annotated tags

| | Lightweight | Annotated |
| --- | --- | --- |
| Kya hai | Sirf ek naam, commit ki taraf pointer | Poora object: tag lagane wale ka naam, email, date aur message |
| Kab use karein | Personal, temporary marks | Releases aur versions (recommended) |
| Command | `git tag v1.0.0` | `git tag -a v1.0.0 -m "..."` |

Releases ke liye hamesha **annotated** tags use karein.

## Tag banana

```bash
# Current commit par annotated tag
git tag -a v1.0.0 -m "First public release"

# Kisi purani commit par tag
git tag -a v0.9.0 a1b2c3d -m "Beta release"

# Lightweight tag
git tag before-refactor
```

## Tags dekhna

```bash
git tag                  # saare tags
git tag -l "v1.*"        # pattern se filter
git show v1.0.0          # tag ki detail aur us commit ki changes
git describe --tags      # current commit sab se qareebi tag se kitna aage hai
```

`git describe --tags` ka output kuch aisa hota hai: `v1.0.0-4-g3f2a9c1`, yaani `v1.0.0` ke baad 4 commits, aur current commit ka hash `3f2a9c1`.

Tag wale code ko dekhne ke liye (ye detached HEAD hoga, [chapter 3](03-branches.md#head-aur-detached-head) dekhein):

```bash
git switch --detach v1.0.0
```

## Tags GitHub par push karna

`git push` default mein tags push **nahi** karta. Alag se push karne parte hain:

```bash
git push origin v1.0.0           # ek tag
git push origin --tags           # saare local tags
git push --follow-tags           # commits ke saath un ke annotated tags bhi
```

Hamesha ke liye `--follow-tags` default banane ke liye:

```bash
git config --global push.followTags true
```

## Tag delete karna

```bash
git tag -d v1.0.0                      # local se delete
git push origin --delete v1.0.0        # GitHub se delete
```

> ⚠️ **Warning:** Jo tag push ho chuka hai aur log use kar rahe hain (jaise package version), use delete kar ke kisi aur commit par dobara banana bahut confusion paida karta hai, kyunke doosron ke paas purana tag reh jata hai. Ghalti ho to tag badalne ke bajaye naya version release karein (`v1.0.1`).

## Semantic Versioning: v1.2.3 ka matlab

Zyada tar projects [Semantic Versioning](https://semver.org/) follow karte hain: `MAJOR.MINOR.PATCH`.

| Hissa | Kab barhayein | Example |
| --- | --- | --- |
| **MAJOR** | Breaking change, purana code toot sakta hai | `1.4.2` se `2.0.0` |
| **MINOR** | Naya feature, purana sab kaam karta rahe | `1.4.2` se `1.5.0` |
| **PATCH** | Sirf bug fix | `1.4.2` se `1.4.3` |

Tag ke naam mein aage `v` lagana (`v1.4.3`) aam riwayat hai.

## GitHub Releases

GitHub par tag ke saath ek **Release** bhi bana sakte hain: release notes, aur zaroorat ho to files (jaise zip, installer) attach kar sakte hain. Users ko updates ka pata bhi releases se chalta hai.

**Website se:**

1. Repository page par **Releases** par click karein, phir **Draft a new release**.
2. Maujooda tag chunein ya naya tag naam likhein.
3. Title aur description likhein. **Generate release notes** button pichle release se ab tak ki pull requests ki list khud bana deta hai.
4. **Publish release** par click karein.

**Terminal se (GitHub CLI `gh` ke saath):**

```bash
gh release create v1.0.0 --title "v1.0.0" --notes "First public release"
gh release create v1.1.0 --generate-notes
```

Release notes mein ye likhna achha hai: naya kya hai, kya fix hua, aur agar breaking change hai to upgrade kaise karein. Is liye project mein ek `CHANGELOG.md` rakhna bhi faidemand hai.

---

[Home](../README.md#table-of-contents) | Pichla chapter: [Stash](07-stash.md) | Agla chapter: [Remotes](09-remotes.md)
