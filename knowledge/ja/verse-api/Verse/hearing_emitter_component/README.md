# hearing_emitter_component

> 要約: エンティティが聞かれる対象であることを示すコンポーネント（`spatial_sense_emitter` を実装）。受動的な発信の有効化 `PassiveEmissionEnabled` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Marks an entity as something that can be heard.
hearing_emitter_component<native><public> := class<final_super>(component, spatial_sense_emitter):
    # Whether passive emission is active.
    # When true, this emitter is discoverable by hearing detectors via its passive channel.
    # Emit pulses are unaffected.
    var PassiveEmissionEnabled<public>:logic = external {}

    @editable
    # Passive Loudness at the source, in decibels.
    var PassiveEmissionLoudness<public>:float

    @editable
    # Passive emission Tags applied to this emitter's sound.
    var PassiveEmissionSoundTags<public>:[]tag = external {}

    OnBeginSimulation<override>():void = external {}

    OnEndSimulation<override>():void = external {}

    # Returns the entity this emitter attributes perceptions to.
    # Override for dynamic attribution.
    # Defaults to the emitter's own entity.
    GetRepresentedEntity<public>()<transacts>:entity_handle = external {}

    # Returns this emitter's passive hearing_data.
    GetPassiveHearingData<public>()<transacts>:hearing_data = external {}

    # Fires a one-shot hearing_detection_event with DetectionState = Instant to overlapping detectors, carrying the given SenseData.
    # Fires regardless of PassiveEmissionEnabled.
    Emit<public>(SenseData:hearing_data):void = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `PassiveEmissionEnabled` | `var PassiveEmissionEnabled<public>:logic = external {}` | Whether passive emission is active. When true, this emitter is discoverable by hearing detectors via its passive channel. Emit pulses are unaffected. |
| `PassiveEmissionLoudness` `@editable` | `var PassiveEmissionLoudness<public>:float` | Passive Loudness at the source, in decibels. |
| `PassiveEmissionSoundTags` `@editable` | `var PassiveEmissionSoundTags<public>:[]tag = external {}` | Passive emission Tags applied to this emitter's sound. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [OnBeginSimulation](OnBeginSimulation.md) |  |
| [OnEndSimulation](OnEndSimulation.md) |  |
| [GetRepresentedEntity](GetRepresentedEntity.md) | Returns the entity this emitter attributes perceptions to. Override for dynamic attribution. Defaults to the emitter's o |
| [GetPassiveHearingData](GetPassiveHearingData.md) | Returns this emitter's passive hearing_data. |
| [Emit](Emit.md) | Fires a one-shot hearing_detection_event with DetectionState = Instant to overlapping detectors, carrying the given Sens |

## 仕様
- 実機の記録（このページの他の関数ページ）: `GetPassiveHearingData` の値、`GetRepresentedEntity` が自分の entity、`RegisterEmitter[]` が 2 回目に失敗、`Emit` の `Instant`。

## 注意点
- 実験的（`@experimental`）な機能。
