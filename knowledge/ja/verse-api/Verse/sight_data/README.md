# sight_data

> 要約: 視覚の知覚データ。明瞭さ `Clarity`、位置 `Position`、検出者の位置 `DetectorPosition` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Sight perception data.
sight_data<public> := class<castable>:
    # Perceived clarity of the entity from `0.0` (invisible) to `1.0` (fully clear).
    Clarity<public>:float = external {}

    # Global position of the represented entity when the event was delivered.
    Position<public>:(/Verse.org/SpatialMath:)vector3 = external {}

    # Global position of the detector when the event was delivered.
    DetectorPosition<public>:(/Verse.org/SpatialMath:)vector3 = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Clarity` | `Clarity<public>:float = external {}` | Perceived clarity of the entity from `0.0` (invisible) to `1.0` (fully clear). |
| `Position` | `Position<public>:(/Verse.org/SpatialMath:)vector3 = external {}` | Global position of the represented entity when the event was delivered. |
| `DetectorPosition` | `DetectorPosition<public>:(/Verse.org/SpatialMath:)vector3 = external {}` | Global position of the detector when the event was delivered. |

## 仕様
- 実機: 500 手前の点から呼んだ `GetSightData` は `clarity=1.000000`、`pos` は emitter の位置、`det` は渡した点。上 5000 の点からでも `clarity=1.000000`。
- 実機: 見えている emitter の `GetCurrentSightData` は `clarity=1.000000 pos=(L=-1200,U=2000,F=500)`。

## 注意点
- 実験的（`@experimental`）な機能。
