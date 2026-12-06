# telekineticon_hold_orientation

> 要約: `telekineticon_component.HoldOrientation` に使い、保持中のオブジェクトの回転の扱いを決める列挙型（`enum<open>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Items`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used with `telekineticon_component.HoldOrientation` to determine the object`s rotation when held.
telekineticon_hold_orientation<native><public> := enum<open>:
```

## 値
```verse
AsGrabbed  # The object maintains its orientation relative to when it was held.
None  # The object does not have a set rotation. Instead, it is rotated as forces interact with it.
```
