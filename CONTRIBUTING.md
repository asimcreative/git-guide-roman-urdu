# Contributing (Is Guide Mein Hissa Kaise Lein)

Shukriya ke aap is guide ko behtar banana chahte hain! Ghaltiyon ki nishandahi, asaan alfaaz, naye examples aur naye sections, sab ka khair maqdam hai.

## Kya contribute kar sakte hain?

- **Ghalti ya purani command:** issue ya pull request kholein. Agar mumkin ho to [official Git documentation](https://git-scm.com/docs) ka link dein, taake check karna aasaan ho.
- **Mushkil paragraph ko asaan banana:** agar koi hissa samajh nahi aaya, to wahi sab se qeemti feedback hai. Issue mein bata dein ke kaun sa hissa.
- **Naya section ya "aam ghalti":** pehle issue khol kar bata dein, taake ek hi kaam do log na karein.

## Likhne ka andaaz (style guide)

- **Commands aur technical terms English mein** rakhein: `commit`, `branch`, `staging area`, `pull request`. Inhein Urdu mein translate na karein, kyunke terminal aur documentation mein yahi alfaaz milte hain.
- **Samjhana simple Roman Urdu mein**, jaise developers aapas mein baat karte hain. Mushkil Urdu alfaaz se bachein.
- Spelling ke liye aam riwayat follow karein: `hai`, `hain`, `karein`, `kyunke`, `zaroori`, `ghalti`, `tareeqa`.
- Har command `bash` **code block** mein ho, aur saath mein `#` comment se short wazahat.
- Jo command kaam mita sakti hai (jaise `reset --hard`, `clean -f`, `push --force`, `stash clear`), us ke saath warning wala blockquote zaroor ho, jo `> ⚠️ **Warning:**` se shuru hota hai.
- Naye tareeqay ko pehle dikhayein (`git switch`, `git restore`) aur purana tareeqa (`git checkout`) saath mein mention karein.
- Examples mein asli lagne wale naam use karein, lekin kabhi asli email, phone number ya token nahi. Email ke liye `ahmed@example.com` jaisa placeholder.

## Chapter ka structure

Har chapter `docs/NN-naam.md` mein hai aur `npm test` ye structure check karta hai:

1. Pehli line `# ` title.
2. Upar aur neeche navigation: `[Home](../README.md#table-of-contents)` aur pichle/agle chapter ke links.
3. `## Is chapter mein` ke neeche sections ki list (anchor links ke saath).
4. Kam az kam ek code block ya table.

Naya chapter add karein to README ki chapters table mein bhi add karein aur `scripts/check.mjs` mein `CHAPTER_COUNT` update karein.

## Pull request se pehle

```bash
npm test
```

Ye check karta hai ke saare links aur anchors sahi hain, har chapter ka structure mukammal hai, aur har `git <command>` asal Git subcommand hai. `npm install` ki zaroorat nahi.

## License

Contribute kar ke aap is baat se mutafiq hain ke aap ka text [CC BY 4.0](LICENSE) aur scripts [MIT License](LICENSE-CODE) ke tehat honge, baaki repository ki tarah.
