# collision_capsule

> 要約: 当たり判定を調べるときに渡す、縦長で両端の丸い形です。立っている人の体の代わりに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
テレポート先に人が立てるか、敵がこの隙間を通れるかを調べるのに使います。球では背の高さを表せず、箱では角が壁に引っかかるので、人の体にはこの形が合います。

## 使い方
足元の位置を渡して、人が立てる空きがあるかを調べる例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

HasRoomForPerson<public>(Context:entity, Feet:vector3)<transacts><decides>:void =
    BodyHeight := 150.0
    # 床に触れないように浮かせる
    Clearance := 10.0
    Body := collision_capsule{Radius := 35.0, Length := BodyHeight}
    Center := transform{Translation := Feet + vector3{Up := Clearance + BodyHeight / 2.0}}
    Blockers := for (Hit : Context.FindOverlapHits(Center, Body)):
        Hit
    Blockers.Length = 0
```

渡すのは足元ではなく中心です。高さの半分だけ上げないと、下半分が床に埋まります。

## 動きと注意点
- `Length`には、丸い両端も含めた全長を入れます。v43.00で測ると、中心から上下に届く長さは`Length`の半分でした。v44.10のdigestのコメントは「両端の半球の中心の間の長さ」のままで、この結果と食い違っています。ぎりぎりの隙間を調べるときは、使うバージョンで長さを確かめておきます。
- 太さより短い`Length`を入れても、直径より低くはなりません。`Radius`が40なら、少なくとも高さ80cmの球になります。
- 書かないと、`Radius`は50、`Length`は100です（v44.00）。

## 宣言
```verse
# A collision capsule aligned along the Z axis.
collision_capsule<native><public> := class(collision_element):
    # The radius of the capsule
    var Radius<public>:float = external {}

    # The length of the capsule's cylindrical section (distance between the two end cap centers)
    var Length<public>:float = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Radius` | `float` | 太さの半径（cm、デフォルト50）。 |
| `Length` | `float` | 両端の丸みも含めた縦の長さ（cm、デフォルト100）。 |

## 関連
- [プレイヤーのテレポートとスタシス](../../../uefn/04_Gameplay_Platform/TeleportAndStasis.md)
- [Scene Graphの制約](../../../uefn/02_SceneGraphDesign/SceneGraphApiConstraints.md)
