# 11. .gitignore: Kaun Si Files Git Mein Nahi Jani Chahiye (Roman Urdu)

Har file Git mein nahi jani chahiye. Passwords wali `.env`, `vendor/` aur `node_modules/` jaise dependency folders, logs, aur editor ki settings ko Git se bahar rakhne ke liye `.gitignore` file use hoti hai.

[Home](../README.md#table-of-contents) | Pichla chapter: [Pull Requests](10-pull-requests.md) | Agla chapter: [Commit Messages](12-commit-messages.md)

## Is chapter mein

- [Kya ignore karna chahiye?](#kya-ignore-karna-chahiye)
- [.gitignore patterns](#gitignore-patterns)
- [Laravel aur Node project ka example](#laravel-aur-node-project-ka-example)
- [Pehle se tracked file ko ignore karna](#pehle-se-tracked-file-ko-ignore-karna)
- [File ignore kyun ho rahi hai? git check-ignore](#file-ignore-kyun-ho-rahi-hai-git-check-ignore)
- [Global gitignore aur .git/info/exclude](#global-gitignore-aur-gitinfoexclude)
- [Khaali folder Git mein rakhna](#khaali-folder-git-mein-rakhna)

---

## Kya ignore karna chahiye?

| Qisam | Examples | Kyun |
| --- | --- | --- |
| Secrets | `.env`, `*.pem`, `credentials.json` | Security. Git history se secret nikalna bahut mushkil hai |
| Dependencies | `vendor/`, `node_modules/` | `composer install` / `npm install` se dobara ban jaate hain |
| Build output | `public/build/`, `dist/` | Source se generate hota hai |
| Logs aur cache | `*.log`, `storage/logs/`, `.cache/` | Har machine par alag, faltu |
| OS / editor files | `.DS_Store`, `Thumbs.db`, `.idea/`, `.vscode/` | Har developer ka apna setup |

Jo cheez lock file se dobara ban sakti hai (`vendor/`), wo ignore hoti hai. Lekin lock file khud (`composer.lock`, `package-lock.json`) application projects mein **commit** karni chahiye, taake sab ke paas exactly same versions install hon.

## .gitignore patterns

Project ke root mein `.gitignore` naam ki file banayein. Har line ek pattern hai:

```gitignore
# Kisi bhi folder mein .env naam ki file
.env

# .log par khatam hone wali saari files
*.log

# Sirf root wala vendor folder (shuru ka slash = repository ka root)
/vendor

# Aakhir ka slash = sirf folder match karo, file nahi
node_modules/

# docs folder ki pdf files (sub-folders ki nahi)
docs/*.pdf

# docs aur us ke saare sub-folders ki pdf files
docs/**/*.pdf

# ! = exception: ye file ignore NA karo
!important.log
```

`#` se shuru hone wali line comment hai. Comment hamesha alag line par likhein, pattern ke saath usi line mein nahi, warna Git use pattern ka hissa samjhega.

> ⚠️ **Warning:** Agar koi folder ignore ho chuka hai to us ke andar ki file ko `!` se wapas nahi la sakte. Git ignored folder ke andar dekhta hi nahi. Pehle folder ki jagah folder ka content ignore karein: `logs/*` aur phir `!logs/keep.log`.

## Laravel aur Node project ka example

Nayi Laravel application ke saath sahi `.gitignore` pehle se aati hai. Kuch aam entries aisi dikhti hain:

```gitignore
/vendor
/node_modules
/public/build
/public/hot
/public/storage
/storage/*.key
.env
.env.backup
.phpunit.result.cache
npm-debug.log
.idea
.vscode
```

Har technology ke liye tayyar templates GitHub ki [github/gitignore](https://github.com/github/gitignore) repository mein hain. GitHub par nayi repository banate waqt bhi ".gitignore template" chun sakte hain.

## Pehle se tracked file ko ignore karna

Ye sab se aam confusion hai: aap ne `.env` ko `.gitignore` mein daala, lekin Git ab bhi us ki changes dikha raha hai. Wajah: **`.gitignore` sirf untracked files par asar karta hai.** Jo file pehle hi commit ho chuki hai, Git use track karta rahega.

Hal: file ko Git ke index se hatayein (aap ke computer se nahi):

```bash
git rm --cached .env
git commit -m "Stop tracking .env"
```

Poora folder:

```bash
git rm -r --cached storage/logs
git commit -m "Stop tracking log files"
```

`--cached` ka matlab hai sirf Git se hatao, disk par file waisi hi rahe.

> ⚠️ **Warning:** Ye file ko **aage** ki commits se hatata hai, purani history mein wo ab bhi maujood hai. Agar `.env` mein asli passwords ya API keys thin aur repository push ho chuki hai, to un sab secrets ko **foran badal dein** (naya password, nayi key). Detail [chapter 14](14-common-mistakes.md#ghalti-se-env-ya-password-commit-ho-gaya) mein.

## File ignore kyun ho rahi hai? git check-ignore

Koi file `git status` mein nazar nahi aa rahi aur samajh nahi aa raha kyun? Ye command batati hai ke kaun si file ki kaun si line use ignore kar rahi hai:

```bash
git check-ignore -v storage/logs/laravel.log
# .gitignore:3:/storage/logs/*    storage/logs/laravel.log
```

Kaun si files track ho rahi hain, ye dekhne ke liye:

```bash
git ls-files
```

## Global gitignore aur .git/info/exclude

**Global gitignore:** OS aur editor ki files (`.DS_Store`, `.idea/`) har project ki `.gitignore` mein daalne ke bajaye ek dafa apne computer par set kar dein:

```bash
git config --global core.excludesFile ~/.gitignore_global
```

Phir `~/.gitignore_global` file mein patterns likhein:

```gitignore
.DS_Store
Thumbs.db
.idea/
*.swp
```

**`.git/info/exclude`:** Isi tarah ke patterns, lekin sirf ek repository ke liye aur sirf aap ke computer par. Ye file commit nahi hoti. Apni personal notes ya scripts ke liye achhi jagah hai jo team ki `.gitignore` mein nahi daalni.

## Khaali folder Git mein rakhna

Git sirf files track karta hai, khaali folders nahi. Agar koi khaali folder repository mein zaroori hai (jaise `storage/uploads`), to riwayat ye hai ke us mein ek khaali `.gitkeep` file rakh dein:

```bash
touch storage/uploads/.gitkeep
git add storage/uploads/.gitkeep
```

`.gitkeep` Git ka koi khaas feature nahi, bas ek aam riwayat hai. Laravel isi kaam ke liye `storage` ke andar `.gitignore` files use karta hai jo folder ka content ignore karti hain lekin khud commit hoti hain.

---

[Home](../README.md#table-of-contents) | Pichla chapter: [Pull Requests](10-pull-requests.md) | Agla chapter: [Commit Messages](12-commit-messages.md)
