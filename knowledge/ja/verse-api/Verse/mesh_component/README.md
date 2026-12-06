# mesh_component

> 要約: エンティティの位置に `mesh` を描画するコンポーネント（`enableable` を実装）。衝突・クエリ・可視などの設定を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Used to render a `mesh` at the location of this entity. A mesh is a set of polygons that can be used to represent shapes in the world such as:
# * foliage and terrain decorations
# * movers (for example, doors and lifts)
# * procedurally created buildings
# 
# Dependencies:
# * `transform_component` on the entity positions the mesh.
mesh_component<native><public> := class<final_super><epic_internal>(component, enableable):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Collidable` | `var Collidable<public>:logic = external {}` | Enable/disable collision on this mesh. If enabled, meshes may collide in the physics simulation. |
| `Queryable` | `var Queryable<public>:logic = external {}` | Enable/disable spatial queries against this mesh. Disabling this field will also disable EntityEnteredEvent/EntityExitedEvent. |
| `Visible` | `var Visible<public>:logic = external {}` | Enable/disable visibility of this mesh. |
| `CanAffectNavigation` | `var CanAffectNavigation<public>:logic = external {}` | When enabled, this mesh's collision can contribute to AI navigation. Still requires collision that blocks pawns. Use with care: NPCs will not route around meshe |
| `EntityEnteredEvent` | `EntityEnteredEvent<native><public>:listenable(entity) = external {}` | Triggered at the beginning of each tick when another entity first overlaps this entity. |
| `EntityExitedEvent` | `EntityExitedEvent<native><public>:listenable(entity) = external {}` | Triggered at the beginning of each tick when another entity is no longer overlapping this entity |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables rendering of this mesh. |
| [Disable](Disable.md) | Disables rendering of this mesh. |
| [IsEnabled](IsEnabled.md) | Succeeds if the component is enabled, fails if it's disabled. |

## 注意点
- `<epic_internal>` のためユーザーコードからは直接継承できない。
