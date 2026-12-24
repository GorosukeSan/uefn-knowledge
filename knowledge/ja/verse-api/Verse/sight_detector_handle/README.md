# sight_detector_handle

> 要約: `sight_detector_component`を指すhandle。見えている間に、いまの`sight_data`を聞くために使う。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 使いどころ
イベントの`SightData`は、届いたときの値です。見えている間に、いまの見えやすさや位置を確かめたいときに、handleへ聞きます。

自分では作れません。[sight_detection_event](../sight_detection_event/README.md)の`Detector`として届くものを使います。detectorそのものを操作したいときは、`GetComponent[]`でcomponentに戻します。

## 使い方
`Detector`と`Emitter`の両方が要るので、イベントごと残しておくのが簡単です。残すのは`Active`のときだけです。`Inactive`で消すと、先に検出していた別の相手が外れただけで、いまの相手の分まで消えます。終わったかどうかは、`GetCurrentSightData`が失敗することでわかります。

```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 最後に見え始めた相手の、いまの見えやすさを答える
clarity_reader_component<public> := class<final_super>(component):

    var LastEvent:?sight_detection_event = false

    # detector の Subscribe で、この entity を受け手にしておく
    OnReceive<override>(SceneEvent:scene_event):logic =
        if:
            Sight := sight_detection_event[SceneEvent]
            Sight.DetectionState = sense_detection_state.Active
        then:
            set LastEvent = option{Sight}
        false

    # もう見えていなければ失敗する
    CurrentClarity()<decides><transacts>:float =
        Sight := LastEvent?
        Sight.Detector.GetCurrentSightData[Sight.Emitter].Clarity
```
（型チェック済み・v44.10）

## 動きと注意点
検出が続いていなければ`GetCurrentSightData`は失敗します。イベントが1件も届いていないうちは、聞く相手のhandleも手に入りません。

500 cm前方の箱では成功して`Clarity`が1.0になり、emitterの`PassiveEmissionEnabled`をfalseにすると失敗しました。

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
| 関数 | 説明 |
| --- | --- |
| [GetCurrentSightData](GetCurrentSightData.md) | 見えている最中のemitterの、いまの`sight_data`を返す。検出中でなければ失敗する。 |
