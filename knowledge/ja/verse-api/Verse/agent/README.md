# agent

> 要約: ゲームに参加する者（player や NPC）。entity の子クラス。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/Simulation`

## 宣言
```verse
agent<native><public> := class<unique><epic_internal>(entity):
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetPossessedEntities](GetPossessedEntities.md)（拡張） | All entities possessed by this agent. |
| [IsEntityPossessed](IsEntityPossessed.md)（拡張） | Checks if an entity is possessed. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `プレイヤーを agent として見たときの entity としての様子（シーン・親・子・component の数）` → `isPlayer=true inScene=true parentIsSim=false children=1 components=4`

## 注意点
- `AddComponents` と `AddEntities` は、エラーを出さずに無視される（確認済み（v44.10 実機））。`AddTag` は使え、リスポーン後も残る。→ PlayerEntity

## 例
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Input }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

# agent がプレイヤーなら入力を取る
IsHuman(A:agent):logic =
    if (player[A]):
        return true
    false
```
