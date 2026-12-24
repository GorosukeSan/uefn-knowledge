# collision_volume

> 要約: 衝突形状の基底（Collidable・Queryable の切り替えとローカル transform）。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Collidable` | `var Collidable<public>:logic = external {}` | この volume の衝突を有効/無効にする。 |
| `Queryable` | `var Queryable<public>:logic = external {}` | この volume に対する空間クエリを有効/無効にする。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetLocalTransform](GetLocalTransform.md) | 体積のローカル transform を返す。 |
| [SetLocalTransform](SetLocalTransform.md) | 体積の、持ち主（entity の component など）に対するローカル transform を設定する。 |

## 実機での挙動
- v44.10: 作って置いただけでは人は乗れず、壁にもならない。`FindOverlapHits` / `FindSweepHits` に渡す形として使う。当たりの結果で得た `TargetVolume` を書き換えても元の mesh は変わらない（→ MeshCollision）
- v44.00: `collision_sphere / collision_box を作っただけのときの Collidable・Queryable` → `sphere=(collidable=true,queryable=true) box=(collidable=true,queryable=true)`

## 仕様
- 実機: `collision_sphere` / `collision_box` を作っただけの `Collidable` と `Queryable` はどちらも true。
