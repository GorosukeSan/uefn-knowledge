# transform_component

> 要約: entity の位置を持つ component（Global / Local / Origin）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Stores the transforms for an entity, which are used to position the entity.
transform_component<native><public> := class<final><final_super>(component):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `GlobalTransform` | `var GlobalTransform<public>:(/Verse.org/SpatialMath:)transform = external {}` | Current transform of the entity, globally referenced. Any value set at construction will be overrridden with the calculation from the Local Transform |
| `LocalTransform` | `var LocalTransform<public>:(/Verse.org/SpatialMath:)transform = external {}` | LocalTransform to its parent/origin |
| `Origin` | `var Origin<public>:?origin = external {}` | alternate origin than the default parent entity |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `entity{} と、SetLocalTransform した子 entity の transform_component` → `fresh=none child=global=(L=0.000000,U=10.000000,F=100.000000) local=(L=0.000000,U=10.000000,F=0.000000)`
