# touch_data
> 要約: 触れた瞬間のぶつかり方です。中身は[collision_hit](../collision_hit/README.md)1つです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 使いどころ
[touch_detection_event](../touch_detection_event/README.md)の`TouchData`として届きます。火花を出す位置が欲しいときは、`Hit`の`ContactPoints`を使います。

だれが触れたかを知るだけなら、イベントの`DetectedEntity`で足ります。`Hit`では、`SourceMeshHandle`が触れられた側、`TargetMeshHandle`が触れてきた側のメッシュです。

## 動きと注意点
値は、触れ始めか離れた瞬間のものです。触れている間に動いていく接触点は、[GetCurrentTouchData](../touch_detector_handle/GetCurrentTouchData.md)で聞き直します。

この型はexperimentalなので、使った島は公開できません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Touch perception data. Carries the underlying collision_hit verbatim so consumers get impulse, contact location, normal, other-entity reference, and any other collision fields the platform exposes.
touch_data<public> := class<castable>:
    # The collision hit that produced this detection.
    Hit<public>:collision_hit
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Hit` | `collision_hit` | 触れたときの衝突の情報。 |

## 関連
- [touch_detection_event](../touch_detection_event/README.md)
- [touch_detector_component](../touch_detector_component/README.md)
- [collision_hit](../collision_hit/README.md)
