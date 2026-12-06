# telekineticon_hold_point

> 要約: `telekineticon_component.HoldPoint` に使い、オブジェクトのどの位置を保持するかを決める列挙型（`enum<open>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Items`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used with `telekineticon_component.HoldPoint` to determine where on an object the object is held.
telekineticon_hold_point<native><public> := enum<open>:
```

## 値
```verse
GrabPoint  # The point on the object from the reticle to the object through the camera when the object is grabbed.
CenterOfMass  # The point of the object representing the object`s balance point.
```
