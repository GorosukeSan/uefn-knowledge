# collision_element

> 要約: 球や箱など、一つの形をまとめて扱うための型です。当たりの結果の`TargetVolume`で受け取ります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
自分で作るときは、[collision_sphere](../collision_sphere/README.md)、[collision_box](../collision_box/README.md)、[collision_capsule](../collision_capsule/README.md)、[collision_point](../collision_point/README.md)のどれかを使います。この型の名前を書くのは、どの形でも受け取れる関数を作るときくらいです。

## 使い方
（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 調べる範囲を、球でも箱でも渡せるようにする
CountTouching<public>(Center:entity, Area:collision_element)<transacts>:int =
    Others := for:
        Hit : Center.FindOverlapHits(Center.GetGlobalTransform(), Area)
        Hit.TargetMeshHandle.GetEntity[] <> Center
    do:
        Hit
    Others.Length
```

## 動きと注意点
- `CollisionProfile`を変えても、調べる相手は絞れません。v44.00で、すべてを無視する`IgnoreAll`の形を渡しても、`FindOverlapHits`と`FindSweepHits`は相手を返しました。相手は、受け取ったあとの条件で絞ります。
- メッシュに当たったときの`TargetVolume`は、球や箱とは限りません。digestによると三角形の形が入ることもあるので、`collision_sphere[Hit.TargetVolume]`のような変換は、失敗する前提で書きます。

## 宣言
```verse
# Base class for collision_volumes that consist of a single volume with a single collision_profile and collision_material for the whole volume. This covers most volume types used in queries and physics, except compound types like a mesh. A query will always return an element rather than a general volume. For example when colliding with a mesh, the element will be a collision_triangle, which is a collision_element and has a single material, rather than a collision_triangle_mesh, which is not an element and has a material palette.
collision_element<native><public> := class<abstract>(collision_volume):
    # The collision_profile for this volume.
    var CollisionProfile<public>:collision_profile = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `CollisionProfile` | `collision_profile` | 物理での、ほかの物との関わり方。 |

## 関連
- [collision_volume](../collision_volume/README.md)
- [collision_profile](../collision_profile/README.md)
