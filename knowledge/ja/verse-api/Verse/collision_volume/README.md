# collision_volume

> 要約: 当たり判定の形すべての基底クラスです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
`FindOverlapHits`と`FindSweepHits`が受け取る形の型で、結果の`SourceVolume`もこの型です。実際に作って渡すのは[collision_sphere](../collision_sphere/README.md)や[collision_box](../collision_box/README.md)で、この型を直接作ることはありません。

ここにある`Collidable`と`Queryable`は、形ごとの切り替えです。壁を通れるようにするといった、置いてあるメッシュの当たり判定を変えたいときは、[mesh_component](../mesh_component/README.md)の同じ名前のフィールドを使います。

## 動きと注意点
- 衝突の結果から取った形を書き換えても、相手は変わりません。結果はコピーです（v44.10）。
- 自分で作った形は、`Collidable`も`Queryable`も`true`で始まります。`Queryable`を`false`にした球を`FindOverlapHits`に渡しても、結果は変わりませんでした（v44.00）。

## 宣言
```verse
# Collision Volumes represent the collision shapes of meshes. They can be detected by Overlap and Sweep queries and generate collisions in the physics simulation.
collision_volume<native><public> := class<abstract>:
    # Enable/disable collision on this volume.
    var Collidable<public>:logic = external {}

    # Enable/disable spatial queries against this volume.
    var Queryable<public>:logic = external {}

    # Get the transform of this volume in the space of its owner (usually a component on an entity)
    GetLocalTransform<public>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}

    # Set the transform of this volume in the space of its owner (usually a component on an entity)
    SetLocalTransform<public>(NewLocalTransform:(/Verse.org/SpatialMath:)transform)<transacts>:void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Collidable` | `logic` | ぶつかる対象にするか。 |
| `Queryable` | `logic` | 調べる関数の対象にするか。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetLocalTransform` | 持ち主から見た位置を返す。作っただけの形では、原点で大きさ1。 |
| `SetLocalTransform` | 持ち主から見た位置を変える。 |

## 関連
- [見えない壁を作る](../../../uefn/02_SceneGraphDesign/MeshCollision.md)
