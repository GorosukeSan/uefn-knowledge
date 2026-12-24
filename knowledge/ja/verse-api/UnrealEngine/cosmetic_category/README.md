# cosmetic_category

> 要約: 見た目のアイテムを着ける場所の種類です。1つの場所に着けられるのは1つだけで、新しく着けると前の物と入れ替わります。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Characters/Cosmetics`

## 使い方
Fortniteのキャラクターで使うのは、アウトフィットの`OutfitCosmeticCategory`です。[cosmetic_loadout_component](../cosmetic_loadout_component/README.md)の`SetCosmetic`に渡します。次の例は、今のアウトフィットを調べて、着ていないときだけ着せます。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Characters/Cosmetics }
using { /UnrealEngine.com/Characters/Cosmetics/Outfits }

DressIfEmpty(Loadout:cosmetic_loadout_component, Outfit:castable_concrete_subtype(cosmetic)):void =
    if (Loadout.CosmeticLoadout[OutfitCosmeticCategory]):
        # もう何か着ている
    else:
        Loadout.SetCosmetic(OutfitCosmeticCategory, Outfit)
```

## 動きと注意点
自分で種類を増やしても、Fortniteのキャラクターの見た目は変わりません。アウトフィット以外の種類は無視されて、警告がログに出ます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# A slot in a cosmetic loadout. Categories are unique, named, module-level instances compared by identity.
cosmetic_category<native><public> := class<unique><final><allocates>:
    # The display name of this category.
    Name<public>:message

    # The full description of this category.
    Description<public>:message
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Name` | `message` | 表示名 |
| `Description` | `message` | 説明 |

## 関連
- [cosmetic_loadout_component](../cosmetic_loadout_component/README.md)
- [Outfits](../Outfits/README.md)
