# collision_volume

> 要約: 衝突形状の基底（Collidable・Queryable の切り替えとローカル transform）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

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
| `Collidable` | `var Collidable<public>:logic = external {}` | Enable/disable collision on this volume. |
| `Queryable` | `var Queryable<public>:logic = external {}` | Enable/disable spatial queries against this volume. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetLocalTransform](GetLocalTransform.md) | Get the transform of this volume in the space of its owner (usually a component on an entity) |
| [SetLocalTransform](SetLocalTransform.md) | Set the transform of this volume in the space of its owner (usually a component on an entity) |

## 実機での挙動
- 確認済み（v44.10 実機）: 作って置いただけでは人は乗れず、壁にもならない。`FindOverlapHits` / `FindSweepHits` に渡す形として使う。当たりの結果で得た `TargetVolume` を書き換えても元の mesh は変わらない（→ MeshCollision）
- 片側だけ確認（v44.00 実機）: `collision_sphere / collision_box を作っただけのときの Collidable・Queryable` → `sphere=(collidable=true,queryable=true) box=(collidable=true,queryable=true)`

## 仕様
- 実機: `collision_sphere` / `collision_box` を作っただけの `Collidable` と `Queryable` はどちらも true。
