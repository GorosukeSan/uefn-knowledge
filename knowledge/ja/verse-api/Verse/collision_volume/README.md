# collision_volume

> 要約: 衝突形状の基底（Collidable・Queryable の切り替えとローカル transform）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Collision Volumes represent the collision shapes of meshes. They can be detected by Overlap and Sweep queries and generate collisions in the physics simulation.
collision_volume<native><public> := class<abstract>:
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
- 片側だけ確認（v44.00 実機）: `collision_sphere / collision_box を作っただけのときの Collidable・Queryable` → `sphere=(collidable=true,queryable=true) box=(collidable=true,queryable=true)`
