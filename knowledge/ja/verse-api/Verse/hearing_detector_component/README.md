# hearing_detector_component

> 要約: エンティティが音を聞けることを示すコンポーネント（`spatial_sense_detector` を実装）。発生源の種類 `EmitterType` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Marks an entity as something that can hear.
hearing_detector_component<native><public> := class<final_super>(component, spatial_sense_detector):
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `EmitterType` | `EmitterType<override>:castable_subtype(spatial_sense_emitter) = external {}` | The emitter type this detector pairs with. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [OnSimulate](OnSimulate.md) |  |
| [OnEndSimulation](OnEndSimulation.md) |  |
| [OnBeginSimulation](OnBeginSimulation.md) |  |
| [Subscribe](Subscribe.md) | Subscribes Receiver to hearing events. When a `hearing_detection_event` from this detector passes Filter, it is sent dow |
| [OnSpatialChange](OnSpatialChange.md) |  |

## 注意点
- 実験的（`@experimental`）な機能。
