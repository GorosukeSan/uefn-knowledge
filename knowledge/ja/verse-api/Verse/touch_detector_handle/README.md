# touch_detector_handle

> 要約: Handle to a `touch_detector_component`.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Handle to a `touch_detector_component`.
touch_detector_handle<public> := class<computes><final><epic_internal>(component_handle(touch_detector_component)):
    # Return the latest touch_data cached for Emitter. Succeeds while the detector has an open contact with it, fails otherwise. Refreshed on every continuing-collide signal.
    GetCurrentTouchData<public>(Emitter:component_handle(touch_emitter_component))<transacts><decides>:touch_data = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetCurrentTouchData](GetCurrentTouchData.md) | Return the latest touch_data cached for Emitter. Succeeds while the detector has an open contact with it, fails otherwis |

## 実機での挙動
（未検証）
