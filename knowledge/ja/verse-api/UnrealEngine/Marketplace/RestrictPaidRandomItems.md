# Marketplace.RestrictPaidRandomItems

> 要約: そのプレイヤーに有料のランダムアイテムを出してはいけない（地域・年齢の規制）なら成功。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Marketplace`

## 宣言
```verse
# Informs if usage of paid random items is restricted for `Player`
# due to platform, territory, age, or user configuration restrictions.
RestrictPaidRandomItems<native><public>(Player:player)<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `プレイヤーで RestrictPaidRandomItems / RestrictDirectPromptsToPurchase` → `random=allowed prompts=allowed`

## 例
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

CanSellRandom(Player:player)<reads>:logic =
    # 有料ランダムアイテムに制限があるプレイヤーでは成功する
    if (RestrictPaidRandomItems[Player]):
        false
    else:
        true
```
