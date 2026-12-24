# cosmetic_loadout_component

> 要約: キャラクターが今着けている見た目のアイテムを持っているcomponentです。`SetCosmetic`で着替えさせます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Characters/Cosmetics`

## 使い方
Fortniteのキャラクターには、これを継承した`fort_cosmetic_loadout_component`が最初から付いています。次の例は、赤チームと青チームでアウトフィットをそろえます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Characters/Cosmetics }
using { /UnrealEngine.com/Characters/Cosmetics/Outfits }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

DressForTeam(Agent:agent, TeamOutfit:castable_concrete_subtype(cosmetic)):void =
    if (Loadout := Agent.GetFortCharacter[].GetEntity[].GetComponent[fort_cosmetic_loadout_component]):
        Loadout.SetCosmetic(OutfitCosmeticCategory, TeamOutfit)
```

キャラクターの`entity`から探し、アウトフィットはクラスの名前で渡します。リスポーンすると元の見た目に戻るので、リスポーンのたびに呼びます。

## 動きと注意点
- 自分でキャラクターに付けることはできません。もともと付いている物を使います。
- 着ている物を外す関数は無いので（v44.10）、別のアウトフィットで置き換えます。
- 島に入ったときから着せておくなら、[fort_player_character](../../Fortnite/fort_player_character/README.md)を元にしたprefabで`CosmeticLoadout`に入れておきます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Lives on the base character entity
cosmetic_loadout_component<native><public> := class<final_super><epic_internal>(component):
    @editable
    var<private> CosmeticLoadout<native><public>:[cosmetic_category]castable_concrete_subtype(cosmetic) = external {}

    # Put NewCosmetic in Category, replacing whatever occupied it.
    SetCosmetic<final><native><public>(Category:cosmetic_category, NewCosmetic:castable_concrete_subtype(cosmetic)):void

    # Applies the authored loadout through the same path a runtime change takes.
    OnAddedToScene<override>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `CosmeticLoadout` | `[cosmetic_category]castable_concrete_subtype(cosmetic)` | 場所ごとに、今着けている物 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetCosmetic` | 渡した場所に着ける。前の物とは入れ替わる |

## 関連
- [cosmetic](../cosmetic/README.md)
- [cosmetic_category](../cosmetic_category/README.md)
- [自作の見た目をプレイヤーに着せる](../../../uefn/03_UI_Presentation/CustomOutfitCosmetics.md)
