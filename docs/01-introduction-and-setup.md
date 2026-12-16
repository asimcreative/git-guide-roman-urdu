# 1. Git Kya Hai aur Setup Kaise Karein (Git Introduction and Setup in Roman Urdu)

Is chapter mein hum samjhenge ke Git aur GitHub kya hain, dono mein farq kya hai, aur apne computer par Git install aur configure kaise karte hain.

[Home](../README.md#table-of-contents) | Agla chapter: [Basic Workflow](02-basic-workflow.md)

## Is chapter mein

- [Git kya hai?](#git-kya-hai)
- [GitHub kya hai? Git aur GitHub mein farq](#github-kya-hai-git-aur-github-mein-farq)
- [Git install karna](#git-install-karna)
- [Pehli dafa configuration: naam aur email](#pehli-dafa-configuration-naam-aur-email)
- [Kuch aur zaroori settings](#kuch-aur-zaroori-settings)
- [GitHub ke saath SSH key setup](#github-ke-saath-ssh-key-setup)
- [HTTPS aur Personal Access Token](#https-aur-personal-access-token)
- [Help kaise lein](#help-kaise-lein)

---

## Git kya hai?

**Git** ek *version control system* hai. Aasaan alfaaz mein: Git aap ke project ki poori history save karta hai. Har dafa jab aap kaam ka ek hissa mukammal karte hain, aap ek **commit** bana dete hain, jo us waqt ke project ki ek "photo" hoti hai.

Is ke fayde:

- Koi bhi purana version wapas laa sakte hain. Kal ka code theek chal raha tha aur aaj sab toot gaya? Kal wala version wapas.
- Pata chalta hai ke kis ne, kab aur kyun koi line change ki.
- Kai developers ek hi project par saath kaam kar sakte hain, bina ek doosre ka kaam overwrite kiye.
- Naye feature ke liye alag **branch** bana kar experiment kar sakte hain, main code ko chhede baghair.

Git *distributed* hai, yaani har developer ke computer par poori history ki copy hoti hai. Internet na bhi ho to aap commit, branch aur history dekhna, sab kar sakte hain.

> 💡 **Tip:** "final.zip", "final-2.zip", "final-sach-mein-final.zip" wala daur khatam. Git ke saath ek hi folder hota hai aur history Git sambhalta hai.

## GitHub kya hai? Git aur GitHub mein farq

| | Git | GitHub |
| --- | --- | --- |
| Kya hai | Ek software (tool) jo aap ke computer par chalta hai | Ek website / service jo Git repositories online host karti hai |
| Kaam | History save karna, branches, merge | Code online rakhna, team ke saath share karna, pull requests, issues, code review |
| Internet | Zaroori nahi | Zaroori |
| Alternatives | (Git hi standard hai) | GitLab, Bitbucket, waghera |

Yaani **Git tool hai, GitHub us tool ke liye online ghar hai.** Aap Git ko GitHub ke baghair bhi use kar sakte hain, lekin team work aur portfolio ke liye GitHub (ya GitLab/Bitbucket) zaroori ho jata hai.

## Git install karna

**Windows:** [git-scm.com](https://git-scm.com/) se "Git for Windows" download karein aur install karein. Is ke saath **Git Bash** bhi aata hai, jo ek terminal hai jis mein Linux jaisi commands chalti hain. Installer ki default settings zyada tar theek hain.

**macOS:** Terminal mein ye command chalayein. Agar Git pehle se nahi hai to Xcode Command Line Tools install karne ka poochega:

```bash
xcode-select --install
```

Ya agar aap [Homebrew](https://brew.sh/) use karte hain:

```bash
brew install git
```

**Ubuntu / Debian Linux:**

```bash
sudo apt update
sudo apt install git
```

Install hone ke baad check karein:

```bash
git --version
```

Output kuch aisa hoga: `git version 2.47.1`. Is guide ki commands (jaise `git switch` aur `git restore`) Git 2.23 ya us se naye version mein chalti hain, isliye purana version ho to update kar lein.

## Pehli dafa configuration: naam aur email

Har commit ke saath aap ka naam aur email save hota hai. Isliye sab se pehle ye set karein:

```bash
git config --global user.name "Ahmed Khan"
git config --global user.email "ahmed@example.com"
```

- `--global` ka matlab hai ye setting aap ke computer ke **tamaam** projects par lagegi.
- Agar kisi ek project mein alag email chahiye (jaise office ka project), us project ke folder mein `--global` ke baghair chalayein. Wo setting sirf usi repository par lagegi.

```bash
cd office-project
git config user.email "ahmed@company.example.com"
```

> 💡 **Tip:** GitHub par wahi email use karein jo aap ke GitHub account mein add hai, warna commits aap ki profile se link nahi honge. Agar email public nahi karna chahte to GitHub ki email settings mein ek `noreply` email milta hai, wo use kar sakte hain.

Apni settings dekhne ke liye:

```bash
git config --list
git config user.name
```

## Kuch aur zaroori settings

**Default branch ka naam `main` rakhein.** Naye repositories mein ab aam tor par `main` use hota hai (purane projects mein `master` milta hai):

```bash
git config --global init.defaultBranch main
```

**Editor set karein.** Jab Git ko commit message ya rebase ke liye editor kholna ho, to wo ye editor kholega. VS Code ke liye:

```bash
git config --global core.editor "code --wait"
```

**Line endings (Windows vs Mac/Linux).** Windows line ke aakhir mein `CRLF` aur Mac/Linux `LF` use karte hain. Mixed team mein bina wajah poori file "changed" na dikhe, is liye:

```bash
# Windows par
git config --global core.autocrlf true

# macOS / Linux par
git config --global core.autocrlf input
```

**Push karte waqt upstream khud set ho (Git 2.37+):**

```bash
git config --global push.autoSetupRemote true
```

Is ke baad nayi branch par pehli dafa sirf `git push` likhna kaafi hoga, `-u origin branch-name` ki zaroorat nahi.

**Short aliases (optional):**

```bash
git config --global alias.st status
git config --global alias.lg "log --oneline --graph --all --decorate"
```

Ab `git st` aur `git lg` likh kar ye commands chala sakte hain.

## GitHub ke saath SSH key setup

GitHub se code push/pull karne ke do tareeqay hain: **SSH** aur **HTTPS**. SSH ek dafa setup karne ke baad har dafa password ya token nahi maangta.

**Step 1: Key banayein.** Email ki jagah apna GitHub email likhein. Passphrase poochay to ek mazboot passphrase rakhna behtar hai.

```bash
ssh-keygen -t ed25519 -C "ahmed@example.com"
```

Ye do files banata hai: `~/.ssh/id_ed25519` (private key, **kabhi kisi ko na dein**) aur `~/.ssh/id_ed25519.pub` (public key, ye GitHub par jaati hai).

**Step 2: Public key copy karein.**

```bash
cat ~/.ssh/id_ed25519.pub
```

Jo line print ho (`ssh-ed25519 AAAA... ahmed@example.com`), use copy karein.

**Step 3: GitHub par add karein.** GitHub par **Settings > SSH and GPG keys > New SSH key** mein jaa kar key paste karein aur save karein.

**Step 4: Test karein.**

```bash
ssh -T git@github.com
```

Pehli dafa "Are you sure you want to continue connecting?" poochay to `yes` likhein. Kamyabi par GitHub aap ka username le kar ek message dikhata hai ke authentication ho gayi.

Ab repositories ko SSH URL se clone karein, jo `git@github.com:username/repo.git` jaisa hota hai.

## HTTPS aur Personal Access Token

HTTPS URL (`https://github.com/username/repo.git`) bhi bilkul theek hai. Bas yaad rakhein ke **GitHub Git operations ke liye account ka password qabool nahi karta.** Password ki jagah:

- **Git Credential Manager** use karein, jo Git for Windows ke saath aata hai. Pehli dafa push karne par browser mein login khulega aur phir credentials save ho jayenge.
- Ya GitHub par **Settings > Developer settings > Personal access tokens** se ek token banayein aur password ki jagah wo paste karein.

> ⚠️ **Warning:** Token bhi password ki tarah secret hai. Use code, screenshots ya chat mein share na karein, aur sirf zaroori permissions dein.

## Help kaise lein

Har command ki documentation Git ke andar hi maujood hai:

```bash
git help commit      # poora manual
git commit -h        # short summary of options
```

---

[Home](../README.md#table-of-contents) | Agla chapter: [Basic Workflow](02-basic-workflow.md)
