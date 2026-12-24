# fort_cosmetic_prefab

> 要約: Fortniteのキャラクターに着ける見た目アイテムの、いちばん基本になるプレハブです。アウトフィットを作るときに直接使うことはありません。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使い方
アウトフィットなら、これを継承して体型ごとに用意された、次の4つのどれかを元にします。

- [masculine_medium_outfit_template](../masculine_medium_outfit_template/README.md)
- [feminine_medium_outfit_template](../feminine_medium_outfit_template/README.md)
- [masculine_large_outfit_template](../masculine_large_outfit_template/README.md)
- [feminine_large_outfit_template](../feminine_large_outfit_template/README.md)

## 動きと注意点
着けられるのはアウトフィットだけです（v44.10）。帽子や背中の飾りを足したいなら、別の`entity`にメッシュを付けて、キャラクターに追いかけさせます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# The entity prefab for a Fortnite cosmetic: a cosmetic_prefab whose cosmetic component is a fort_cosmetic_component.
fort_cosmetic_prefab<native><public> := class<concrete><epic_internal>((/UnrealEngine.com:)Characters.Cosmetics.cosmetic_prefab):
    CosmeticComponent<override>:fort_cosmetic_component = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `CosmeticComponent` | `fort_cosmetic_component` | 見た目アイテムであることを示すcomponent |

## 関連
- [fort_outfit_cosmetic_prefab](../fort_outfit_cosmetic_prefab/README.md)
- [cosmetic_prefab](../../UnrealEngine/cosmetic_prefab/README.md)
