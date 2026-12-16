# 7. Git Stash: Adhoora Kaam Side Par Rakhna (Roman Urdu)

Aap ek feature par kaam kar rahe hain, kaam adhoora hai, aur achanak production mein bug aa gaya. Adhoora kaam commit nahi karna, lekin branch bhi badalni hai. Yahi kaam `git stash` ka hai: changes ko ek taraf "jeb" mein rakh do, baad mein wapas nikaal lo.

[Home](../README.md#table-of-contents) | Pichla chapter: [Undoing Changes](06-undoing-changes.md) | Agla chapter: [Tags and Releases](08-tags-and-releases.md)

## Is chapter mein

- [Basic stash: save aur wapas](#basic-stash-save-aur-wapas)
- [Stash ko naam dena aur list dekhna](#stash-ko-naam-dena-aur-list-dekhna)
- [pop vs apply](#pop-vs-apply)
- [Nayi (untracked) files bhi stash karna](#nayi-untracked-files-bhi-stash-karna)
- [Sirf kuch files stash karna](#sirf-kuch-files-stash-karna)
- [Stash ke andar kya hai? Dekhna](#stash-ke-andar-kya-hai-dekhna)
- [Stash delete karna](#stash-delete-karna)
- [Stash se branch banana](#stash-se-branch-banana)
- [Real example: urgent bug fix](#real-example-urgent-bug-fix)

---

## Basic stash: save aur wapas

```bash
git stash          # changes side par rakho, working directory saaf
git stash pop      # sab se nayi stash wapas lao aur list se hata do
```

`git stash` (jo asal mein `git stash push` ka chhota roop hai) tracked files ki staged aur unstaged dono changes utha leta hai.

## Stash ko naam dena aur list dekhna

Ek se zyada stash hon to baad mein yaad nahi rehta ke kaun si kis cheez ki thi. Naam de dein:

```bash
git stash push -m "cart page half done"
git stash list
# stash@{0}: On feature/cart: cart page half done
# stash@{1}: WIP on main: 3f2a9c1 Add home page
```

`stash@{0}` hamesha sab se nayi stash hoti hai.

## pop vs apply

```bash
git stash pop                 # wapas lao + list se hata do
git stash apply               # wapas lao, lekin list mein bhi rehne do
git stash apply stash@{1}     # koi khaas stash
git stash pop stash@{1}
```

`apply` tab faidemand hai jab wahi changes ek se zyada branches par lagani hon.

> 💡 **Tip:** Agar `pop` ke dauraan conflict aa jaye, to Git stash ko list se **nahi** hatata, taake aap ka kaam zaya na ho. Conflict theek karein, `git add` karein, aur jab sab theek ho jaye to `git stash drop` se khud hata dein.

## Nayi (untracked) files bhi stash karna

Default mein `git stash` nayi files (jo kabhi `git add` nahi hui) ko nahi uthata. Unhein bhi shamil karne ke liye:

```bash
git stash -u            # untracked files bhi
git stash push -u -m "new invoice files"
```

## Sirf kuch files stash karna

```bash
git stash push -m "only config" -- config/app.php
git stash push -- src/Cart.php src/Checkout.php
```

`--` ke baad jo paths hain sirf wohi stash honge, baaki changes waisi hi rahengi.

## Stash ke andar kya hai? Dekhna

```bash
git stash show              # kaun si files badli
git stash show -p           # poori changes (diff)
git stash show -p stash@{1}
```

## Stash delete karna

```bash
git stash drop              # sab se nayi stash delete
git stash drop stash@{2}    # khaas stash delete
git stash clear             # SAARI stashes delete
```

> ⚠️ **Warning:** `git stash clear` aur `drop` ke baad stash list mein nazar nahi aati. Mushkil technical tareeqon se kabhi kabhi wapas mil jaati hai, lekin is par bharosa na karein. `clear` chalane se pehle `git stash list` zaroor dekh lein.

## Stash se branch banana

Kabhi stash ko wapas lagane par bahut conflicts aate hain, kyunke tab se branch kaafi aage nikal chuki hai. Behtar hai ke us commit se nayi branch bana lein jahan stash bani thi:

```bash
git stash branch feature/cart-v2 stash@{0}
```

Ye nayi branch banata hai, stash wali commit par jata hai, stash lagata hai aur kamyabi par stash ko list se hata deta hai.

## Real example: urgent bug fix

```bash
# feature/cart par adhoora kaam chal raha hai
git stash push -u -m "cart wip"

# urgent fix
git switch main
git pull
git switch -c hotfix/checkout-500
# ... fix karo ...
git commit -am "Fix 500 error on checkout when cart is empty"
git push -u origin hotfix/checkout-500

# wapas apne kaam par
git switch feature/cart
git stash pop
```

> 💡 **Tip:** Stash short-term cheez hai, ghanton ya ek do din ke liye. Agar kaam kayi din side par rakhna hai, to us ke bajaye branch par ek "WIP" commit kar dein aur baad mein `git reset --soft HEAD~1` ya interactive rebase se saaf kar lein. Commits branch par nazar aati hain, stashes aksar bhool jaati hain.

---

[Home](../README.md#table-of-contents) | Pichla chapter: [Undoing Changes](06-undoing-changes.md) | Agla chapter: [Tags and Releases](08-tags-and-releases.md)
