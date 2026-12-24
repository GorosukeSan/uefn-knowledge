# sight_data
> 要約: 視覚で何かを見つけたときの、はっきりさと位置です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 使いどころ
[sight_detection_event](../sight_detection_event/README.md)の`SightData`として届きます。こちらは見つけた瞬間の値です。見えている間の新しい値は、[GetCurrentSightData](../sight_detector_handle/GetCurrentSightData.md)で聞きます。

相手までの距離が要るときは、`Position`と`DetectorPosition`の差から計算します。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Perception }
using { /Verse.org/SpatialMath }

# 2 m 以内なら、すぐに気付く
IsClose(Data:sight_data)<reads><decides>:void =
    Distance(Data.Position, Data.DetectorPosition) <= 200.0
```

## 動きと注意点
`Clarity`は0から1の値ですが、v44.00では500 cmでも5000 cmでも1.0でした。遠いほど見つかりにくくしたいなら、`Clarity`ではなく、上のように計った距離で決めます。

この型はexperimentalなので、使った島は公開できません。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Clarity` | `float` | 見え方のはっきりさ。0が見えない、1がはっきり見える。 |
| `Position` | `(/Verse.org/SpatialMath:)vector3` | 見つけた相手の位置。 |
| `DetectorPosition` | `(/Verse.org/SpatialMath:)vector3` | 見ている側の位置。 |

## 関連
- [sight_detection_event](../sight_detection_event/README.md)
- [sight_emitter_component](../sight_emitter_component/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
