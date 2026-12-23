# cosmetic_loadout_component.SetCosmetic

> 要約: Put NewCosmetic in Category, replacing whatever occupied it.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Characters/Cosmetics`

## 宣言
```verse
# Put NewCosmetic in Category, replacing whatever occupied it.
SetCosmetic<final><native><public>(Category:cosmetic_category, NewCosmetic:castable_concrete_subtype(cosmetic)):void
```

## 性質（宣言から）
- `<final>`: 派生で上書きできない
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_player_character{} の CosmeticLoadoutComponent に SetCosmetic → シーンに入れる → 別の cosmetic に替える` → `default=0 set=1 inScene=1 cosmeticComponents=1 | replace -> other count=1 cosmeticComponents=1`

## 例
```verse
using { /UnrealEngine.com/Characters/Cosmetics }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

Equip(Loadout:cosmetic_loadout_component, Category:cosmetic_category, Kind:castable_concrete_subtype(cosmetic)):void =
    Loadout.SetCosmetic(Category, Kind)
```
