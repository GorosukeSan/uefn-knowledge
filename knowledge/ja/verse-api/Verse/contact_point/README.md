# contact_point

> 要約: 物どうしがぶつかった場所の、1点分の情報です。位置、面の向き、衝撃の強さ、めり込んだ深さが入ります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使い方
[collision_hit](../collision_hit/README.md)の`ContactPoints`に、触れた点の数だけ入って届きます。火花や傷のエフェクトを出すなら、`ContactPosition`に置いて、`ContactNormal`の向きに飛ばします。

次の例は、いちばん強くぶつかった点を1つ選びます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# 接触点が1つも無ければ失敗する
FindStrongestContact(Hit:collision_hit)<transacts><decides>:contact_point =
    var Strongest:contact_point = Hit.ContactPoints[0]
    for:
        Point : Hit.ContactPoints
        Point.ContactImpulse.Length() > Strongest.ContactImpulse.Length()
    do:
        set Strongest = Point
    Strongest
```

`ContactImpulse`はベクトルなので、強さは`Length()`で比べます。軽く触れただけなら音を鳴らさない、といった判断にも使えます。

## 動きと注意点
`@experimental`なので、公開する島では使えません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
contact_point<native><public> := struct<epic_internal>:
    ContactPosition<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    ContactNormal<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    ContactImpulse<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    ContactDepth<native><public>:float = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ContactPosition` | `vector3` | 触れた場所（ワールド座標） |
| `ContactNormal` | `vector3` | 触れた面の法線 |
| `ContactImpulse` | `vector3` | ぶつかった衝撃 |
| `ContactDepth` | `float` | めり込んだ深さ |
