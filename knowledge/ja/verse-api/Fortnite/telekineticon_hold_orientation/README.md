# telekineticon_hold_orientation

> 要約: 離れてつかんだ物の向きを、保つか、なりゆきに任せるかを選ぶ値です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Items`

## 使いどころ
[telekineticon_component](../telekineticon_component/README.md)の`HoldOrientationType`に入れます。`AsGrabbed`ではつかんだときの向きを保つので、箱を積むのに向いています。`None`ではぶつかると回るので、振り子のようにぶらぶらさせたいときに選びます。

## 宣言
```verse
# Used with `telekineticon_component.HoldOrientation` to determine the object`s rotation when held.
telekineticon_hold_orientation<native><public> := enum<open>:
    # The object maintains its orientation relative to when it was held.
    AsGrabbed
    # The object does not have a set rotation. Instead, it is rotated as forces interact with it.
    None
```
