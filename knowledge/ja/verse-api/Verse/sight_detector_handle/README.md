# sight_detector_handle

> 要約: Handle to a `sight_detector_component`. Use to read the current sight_data for an emitter during an active detection.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Handle to a `sight_detector_component`. Use to read the current sight_data for an emitter during an active detection.
sight_detector_handle<public> := class<computes><final><epic_internal>(component_handle(sight_detector_component)):
    # Returns the current sight_data for the given emitter as seen by this detector.
    # Fails if the detector is not currently detecting the given emitter.
    GetCurrentSightData<public>(Emitter:component_handle(sight_emitter_component))<transacts><decides>:sight_data = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetCurrentSightData](GetCurrentSightData.md) | Returns the current sight_data for the given emitter as seen by this detector. Fails if the detector is not currently de |

## 実機での挙動
（未検証）

## 仕様
- 実機: 前方 500 の箱は `GetCurrentSightData` が成功して `clarity=1.000000`、emitter の `PassiveEmissionEnabled` を false にすると失敗した。
