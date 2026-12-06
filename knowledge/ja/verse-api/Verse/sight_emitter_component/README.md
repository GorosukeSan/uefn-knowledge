# sight_emitter_component

> 要約: エンティティが見られる対象であることを示すコンポーネント。可視点 `VisibilityPoints` と受動的な発信の有効化を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Marks an entity as something that can be seen.
sight_emitter_component<native><public> := class<final_super>(component):
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `VisibilityPoints` | `var VisibilityPoints<public>:[]origin = external {}` | Points on the entity whose visibility determines the entity's visibility. The entity is perceived while any of these points are visible and its transform is ins |
| `PassiveEmissionEnabled` | `var PassiveEmissionEnabled<public>:logic = external {}` | Whether this emitter is currently perceivable by sight detectors. Set to false to suppress passive detection. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [OnBeginSimulation](OnBeginSimulation.md) |  |
| [OnEndSimulation](OnEndSimulation.md) |  |
| [GetRepresentedEntity](GetRepresentedEntity.md) | Returns the entity this emitter attributes perceptions to. Override for dynamic attribution, e.g. a held weapon attribut |
| [GetSightData](GetSightData.md) | Returns this emitter's current sight_data, evaluated from the given detector position. |

## 注意点
- 実験的（`@experimental`）な機能。
