# telekineticon_hold_point

> 要約: 離れてつかんだ物の、どこを持つかを選ぶ値です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Items`

## 使いどころ
[telekineticon_component](../telekineticon_component/README.md)の`HoldPointType`に入れます。`GrabPoint`は照準で狙った所を持つので、長い板の端をつまむような持ち方になります。`CenterOfMass`は重心を持つので、どこを狙っても安定します。物を並べるパズルなら`CenterOfMass`が扱いやすいです。

## 宣言
```verse
# Used with `telekineticon_component.HoldPoint` to determine where on an object the object is held.
telekineticon_hold_point<native><public> := enum<open>:
    # The point on the object from the reticle to the object through the camera when the object is grabbed.
    GrabPoint
    # The point of the object representing the object`s balance point.
    CenterOfMass
```
