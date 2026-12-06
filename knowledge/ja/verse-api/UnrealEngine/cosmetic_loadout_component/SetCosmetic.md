# cosmetic_loadout_component.SetCosmetic

> 要約: Put NewCosmetic in Category, replacing whatever occupied it.
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Characters/Cosmetics`

## 宣言
```verse
# Put NewCosmetic in Category, replacing whatever occupied it.
SetCosmetic<final><native><public>(Category:cosmetic_category, NewCosmetic:castable_concrete_subtype(cosmetic)):void
```

## 性質（宣言から）
- `<final>`: 派生で上書きできない
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
（未検証）
