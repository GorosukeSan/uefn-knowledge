# rarity_component

> 要約: エンティティのレアリティを示すコンポーネント。`Rarity` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Component that denotes the rarity of an entity.
rarity_component<native><public> := class<final_super>(component):
    # The rarity of this entity. An entity can have only one rarity.
    var Rarity<public>:rarity = external {}

    OnBeginSimulation<override>():void = external {}

    OnEndSimulation<override>():void = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Rarity` | `var Rarity<public>:rarity = external {}` | The rarity of this entity. An entity can have only one rarity. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [OnBeginSimulation](OnBeginSimulation.md) |  |
| [OnEndSimulation](OnEndSimulation.md) |  |

## 仕様
- `Rarity` を `epic_rarity` にした entity を `RemoveFromParent` したあとも、`Rarity` は `epic` のまま読める（UEFN 実機の記録: `rarityAfterRemove=epic inScene=false`）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 持っている entity が epic 以上か
IsEpicOrBetter(E:entity)<decides><reads>:epic_rarity =
    epic_rarity[E.GetComponent[rarity_component].Rarity]

# レア度を付ける（AddComponents は no_rollback なので普通の関数の中で呼ぶ）
Mark(E:entity):void =
    E.AddComponents(array{rarity_component{Entity := E, Rarity := rare_rarity{}}})
```
