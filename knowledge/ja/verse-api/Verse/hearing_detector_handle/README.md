# hearing_detector_handle

> 要約: `hearing_detector_component`を指すhandle。聞こえている間に、いまの`hearing_data`を聞くために使う。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 使いどころ
イベントの`HearingData`は、聞こえ始めたときの値です。聞こえている間に音量や位置をもう一度見たいときに、handleへ聞きます。

自分では作れません。[hearing_detection_event](../hearing_detection_event/README.md)の`Detector`として届くものを使います。detectorそのものを操作したいときは、`GetComponent[]`でcomponentに戻します。

## 使い方
`Detector`と`Emitter`の両方が要るので、イベントごと残しておくのが簡単です。残すのは`Active`のときだけです。`Inactive`で消すと、先に検出していた別の相手が外れただけで、いまの相手の分まで消えます。終わったかどうかは、`GetCurrentHearingData`が失敗することでわかります。

```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 最後に聞こえ始めた相手の、いまの音量を答える
loudness_reader_component<public> := class<final_super>(component):

    var LastEvent:?hearing_detection_event = false

    # detector の Subscribe で、この entity を受け手にしておく
    OnReceive<override>(SceneEvent:scene_event):logic =
        if:
            Hearing := hearing_detection_event[SceneEvent]
            Hearing.DetectionState = sense_detection_state.Active
        then:
            set LastEvent = option{Hearing}
        false

    # もう聞こえていなければ失敗する
    CurrentLoudness()<decides><transacts>:float =
        Hearing := LastEvent?
        Hearing.Detector.GetCurrentHearingData[Hearing.Emitter].Loudness
```
（型チェック済み・v44.10）

## 動きと注意点
検出が続いていなければ`GetCurrentHearingData`は失敗します。イベントが1件も届いていないうちは、聞く相手のhandleも手に入りません。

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
| 関数 | 説明 |
| --- | --- |
| [GetCurrentHearingData](GetCurrentHearingData.md) | 聞こえている最中のemitterの、いまの`hearing_data`を返す。検出中でなければ失敗する。 |
