# player

> 要約: 人が操作する agent。IsActive は参加中で、まだ抜けていないときに成功する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Simulation`

## 宣言
```verse
player<native><public> := class<unique><persistent><module_scoped_var_weak_map_key><epic_internal>(agent):
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [IsActive](IsActive.md) | Succeeds when this `player` may be used as a module-scoped `var` `weak_map` key. This coincides with the corresponding p |
| [ProjectWorldToViewport](ProjectWorldToViewport.md)（拡張） | Transforms a 3D world position to viewport space coordinates in centimeters. Returns a vector3 where `Left` is the horiz |
| [DeprojectViewportToWorld](DeprojectViewportToWorld.md)（拡張） | Transforms the given viewport space coordinates into 3D world origin and direction vectors. ViewportPosition is in centi |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `プレイヤーの IsActive とプレイヤー数` → `active=true players=1`
