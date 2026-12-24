# Cosmetics（モジュール）

> 要約: キャラクターの見た目を変えるための型が入ったモジュールです。アウトフィットを作る、着せる、着せ替え画面に出す、に使います。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Characters/Cosmetics`

## やりたいことから探す
| やりたいこと | 見るページ |
| --- | --- |
| キャラクターを着替えさせる | [cosmetic_loadout_component](../cosmetic_loadout_component/README.md) |
| アウトフィットの名前や絵を画面に出す | [cosmetic](../cosmetic/README.md) |
| 自分のアウトフィットを作る | [自作の見た目をプレイヤーに着せる](../../../uefn/03_UI_Presentation/CustomOutfitCosmetics.md) |
| 用意されたアウトフィットで試す | [creative_mannequin_outfit](../../Fortnite/creative_mannequin_outfit/README.md) |

アウトフィットを着ける場所の`OutfitCosmeticCategory`は、この下の[Outfits](../Outfits/README.md)にあります。`using`を分けて書くので、忘れないようにします。

## 値
| 名前 | 型 | 説明 |
| --- | --- | --- |
| `DefaultCosmeticStyle` | `cosmetic_style` | どのアウトフィットにも必ず入れるスタイル。名前とアイコンもここから読まれる |

## 関連
- [Outfits](../Outfits/README.md)
- [cosmetic_style](../cosmetic_style/README.md)
