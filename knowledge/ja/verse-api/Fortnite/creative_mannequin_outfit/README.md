# creative_mannequin_outfit

> 要約: Fortniteが用意している、マネキンの見た目のアウトフィットです。全員を同じ見た目にそろえたいときや、着せ替えの仕組みを試すときに使えます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使い方
次の例は、渡したキャラクターにマネキンのアウトフィットを着せます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Characters/Cosmetics/Outfits }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

DressAsMannequin(Agent:agent):void =
    if (Loadout := Agent.GetFortCharacter[].GetEntity[].GetComponent[fort_cosmetic_loadout_component]):
        Loadout.SetCosmetic(OutfitCosmeticCategory, creative_mannequin_outfit)
```

自作のアウトフィットが出てこないときは、代わりにこれを着せてみます。マネキンになれば、着せるほうのコードは合っていて、原因は自作のプレハブかクラスにあると分かります。

## 動きと注意点
- 渡すのは`creative_mannequin_outfit{}`ではなく、クラスの名前です。
- リスポーンすると元の見た目に戻ります。着せたままにしたいなら、リスポーンのたびに着せ直します。
- 脱がせる関数はありません（v44.10）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# The Fortnite Creative mannequin outfit. To dress a Fortnite character in it, call SetCosmetic(OutfitCosmeticCategory, creative_mannequin_outfit) on the fort_cosmetic_loadout_component of the character's entity.
creative_mannequin_outfit<public> := class<concrete><final>(fort_outfit_cosmetic):
    Styles<override>:[(/UnrealEngine.com:)Characters.Cosmetics.cosmetic_style]castable_concrete_subtype((/UnrealEngine.com:)Characters.Cosmetics.cosmetic_prefab) = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Styles` | `[cosmetic_style]castable_concrete_subtype(cosmetic_prefab)` | スタイルごとの見た目のプレハブ |

## 関連
- [cosmetic_loadout_component](../../UnrealEngine/cosmetic_loadout_component/README.md)
- [自作の見た目をプレイヤーに着せる](../../../uefn/03_UI_Presentation/CustomOutfitCosmetics.md)
