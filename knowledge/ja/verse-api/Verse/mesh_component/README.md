# mesh_component

> 要約: エンティティの位置に `mesh` を描画するコンポーネント（`enableable` を実装）。衝突・クエリ・可視などの設定を持つ。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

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
    # Enables rendering of this mesh.
    Enable<native><override>():void

    # Disables rendering of this mesh.
    Disable<native><override>():void

    # Succeeds if the component is enabled, fails if it's disabled.
    IsEnabled<native><override>()<transacts><decides>:void

    # Enable/disable collision on this mesh. If enabled, meshes may collide in the physics simulation.
    var Collidable<public>:logic = external {}

    # Enable/disable spatial queries against this mesh. Disabling this field will also disable EntityEnteredEvent/EntityExitedEvent.
    var Queryable<public>:logic = external {}

    # Enable/disable visibility of this mesh.
    var Visible<public>:logic = external {}

    # When enabled, this mesh's collision can contribute to AI navigation. Still requires collision that blocks pawns. Use with care: NPCs will not route around meshes that do not affect navigation. Server-authoritative: this value is not replicated.
    var CanAffectNavigation<public>:logic = external {}

    # Triggered at the beginning of each tick when another entity first overlaps this entity.
    EntityEnteredEvent<native><public>:listenable(entity) = external {}

    # Triggered at the beginning of each tick when another entity is no longer overlapping this entity
    EntityExitedEvent<native><public>:listenable(entity) = external {}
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

## 実機での挙動
- 確認済み（v44.10 実機）: 人が乗る・ぶつかるかを決めるのは `Queryable`。`Collidable = false` だけでは人は止まる（→ MeshCollision）

## 仕様
- `Enabled`（`Enable` / `Disable` で切り替える状態）とは別。UEFN 実機の記録: Disable → Enable のあとも `Visible` / `Collidable` / `Queryable` の値は保たれ、`Visible = false` にして `Enable` しても `Visible` は戻らない。

## 注意点
- `<epic_internal>` のためユーザーコードからは直接継承できない。

## 例
```verse
using { /Verse.org/SceneGraph }

HideAndSolidify(M:mesh_component):void =
    set M.Visible = false
    set M.Collidable = false
```
