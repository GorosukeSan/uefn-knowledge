# Marketplace.RestrictDirectPromptsToPurchase

> 要約: そのプレイヤーに購入を直接うながす表示をしてはいけない（地域・年齢の規制）なら成功。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Marketplace`

## 宣言
```verse
# Informs if usage of direct prompts to purchase is restricted for `Player`.
RestrictDirectPromptsToPurchase<native><public>(Player:player)<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `プレイヤーで RestrictDirectPromptsToPurchase` → `allowed`

## 例
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

CanPrompt(Player:player)<reads>:logic =
    # 直接の購入案内に制限があるプレイヤーでは成功する
    if (RestrictDirectPromptsToPurchase[Player]):
        false
    else:
        true
```
