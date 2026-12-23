# player

> 要約: 人が操作する agent。IsActive は参加中で、まだ抜けていないときに成功する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/Simulation`

## 宣言
```verse
player<native><public> := class<unique><persistent><module_scoped_var_weak_map_key><epic_internal>(agent):
    # Succeeds when this `player` may be used as a module-scoped `var` `weak_map` key. This coincides with the corresponding player having joined the game and not yet left. Using a `player` as a module-scope `var` `weak_map` key when this method fails results in a runtime error.
    IsActive<native><public>()<decides><reads>:void
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [IsActive](IsActive.md) | Succeeds when this `player` may be used as a module-scoped `var` `weak_map` key. This coincides with the corresponding p |
| [ProjectWorldToViewport](ProjectWorldToViewport.md)（拡張） | Transforms a 3D world position to viewport space coordinates in centimeters. Returns a vector3 where `Left` is the horiz |
| [DeprojectViewportToWorld](DeprojectViewportToWorld.md)（拡張） | Transforms the given viewport space coordinates into 3D world origin and direction vectors. ViewportPosition is in centi |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `プレイヤーの IsActive とプレイヤー数` → `active=true players=1`

## 注意点
- `AddComponents` と `AddEntities` は、エラーを出さずに無視される（確認済み（v44.10 実機））。`AddTag` は使え、リスポーン後も残る。→ PlayerEntity

## 例
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Input }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

# agent が player のときだけ入力を取る
GetInput(A:agent):?player_input =
    if (P := player[A]):
        return option{GetPlayerInput[P]}
    false
```
