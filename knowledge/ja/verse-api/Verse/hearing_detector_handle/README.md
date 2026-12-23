# hearing_detector_handle

> 要約: Handle to a `hearing_detector_component`. Use to read the current `hearing_data` for an emitter during an active detection.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Handle to a `hearing_detector_component`. Use to read the current `hearing_data` for an emitter during an active detection.
hearing_detector_handle<public> := class<computes><final><epic_internal>(component_handle(hearing_detector_component)):
    # Returns the current hearing_data for the given emitter as heard by this detector.
    # Fails if the detector is not currently detecting the given emitter.
    GetCurrentHearingData<public>(Emitter:component_handle(hearing_emitter_component))<transacts><decides>:hearing_data = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetCurrentHearingData](GetCurrentHearingData.md) | Returns the current hearing_data for the given emitter as heard by this detector. Fails if the detector is not currently |

## 実機での挙動
（未検証）

## 仕様
- 実機: 聞こえている状態で detector を `RemoveFromEntity` した後は `currentAfterRemove=noevent`（イベントが無いため `GetCurrentHearingData` は呼べていない）。
