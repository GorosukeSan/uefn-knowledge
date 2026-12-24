# hearing_data

> 要約: 聴覚の知覚データ。音の大きさ `Loudness`、位置 `Position`、サウンドタグ `SoundTags` を持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Hearing perception data.
hearing_data<public> := class<castable>:
    # Loudness at the source, in decibels.
    Loudness<public>:float

    # Global position the sound came from, at observation time.
    Position<public>:(/Verse.org/SpatialMath:)vector3 = external {}

    # Tags classifying this sound.
    SoundTags<public>:[]tag = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Loudness` | `Loudness<public>:float` | 音源での音の大きさ（デシベル）。 |
| `Position` | `Position<public>:(/Verse.org/SpatialMath:)vector3 = external {}` | 観測した時点の、音が出たグローバル位置。 |
| `SoundTags` | `SoundTags<public>:[]tag = external {}` | この音を分類する tag。 |

## 仕様
- 実機: `PassiveEmissionLoudness=50` の emitter の `GetPassiveHearingData` は `loudness=50`、`Position` は entity の位置と一致、`tags=0`。

## 注意点
- 実験的（`@experimental`）な機能。
