# telekineticon_hold_point

> 要約: `telekineticon_component.HoldPoint` に使い、オブジェクトのどの位置を保持するかを決める列挙型（`enum<open>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Items`

## 宣言
```verse
# Used with `telekineticon_component.HoldPoint` to determine where on an object the object is held.
telekineticon_hold_point<native><public> := enum<open>:
    # The point on the object from the reticle to the object through the camera when the object is grabbed.
    GrabPoint
    # The point of the object representing the object`s balance point.
    CenterOfMass
```
