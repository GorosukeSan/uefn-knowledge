# Outfits（モジュール）

> 要約: アウトフィットを着ける場所`OutfitCosmeticCategory`が入ったモジュールです。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Characters/Cosmetics/Outfits`

## 使い方
`SetCosmetic`の1つ目に渡します。`Cosmetics`とは別に、このモジュールの`using`も書きます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Characters/Cosmetics }
using { /UnrealEngine.com/Characters/Cosmetics/Outfits }

WearMannequin(Loadout:cosmetic_loadout_component):void =
    Loadout.SetCosmetic(OutfitCosmeticCategory, creative_mannequin_outfit)
```

## 値
| 名前 | 型 | 説明 |
| --- | --- | --- |
| `OutfitCosmeticCategory` | `cosmetic_category` | アウトフィットを着ける場所 |

## 関連
- [cosmetic_loadout_component](../cosmetic_loadout_component/README.md)
- [cosmetic_category](../cosmetic_category/README.md)
