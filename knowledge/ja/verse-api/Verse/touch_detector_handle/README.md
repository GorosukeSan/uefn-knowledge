# touch_detector_handle

> 要約: `touch_detector_component`を指すhandle。触れている間に、いまの`touch_data`を聞くために使う。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 使いどころ
イベントの`TouchData`は、触れた瞬間の値で固定されます。触れている間に変わっていく接触点などを見たいときに、handleへ聞きます。

自分では作れません。[touch_detection_event](../touch_detection_event/README.md)の`Detector`として届くものを使います。detectorそのものを操作したいときは、`GetComponent[]`でcomponentに戻します。

## 使い方
`Detector`と`Emitter`の両方が要るので、イベントごと残しておくのが簡単です。残すのは`Active`のときだけです。`Inactive`で消すと、先に検出していた別の相手が外れただけで、いまの相手の分まで消えます。終わったかどうかは、`GetCurrentTouchData`が失敗することでわかります。

```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 最後に触れ始めた相手との、いまの接触を答える
contact_reader_component<public> := class<final_super>(component):

    var LastEvent:?touch_detection_event = false

    # detector の Subscribe で、この entity を受け手にしておく
    OnReceive<override>(SceneEvent:scene_event):logic =
        if:
            Touch := touch_detection_event[SceneEvent]
            Touch.DetectionState = sense_detection_state.Active
        then:
            set LastEvent = option{Touch}
        false

    # もう離れていれば失敗する
    CurrentContact()<decides><transacts>:collision_hit =
        Touch := LastEvent?
        Touch.Detector.GetCurrentTouchData[Touch.Emitter].Hit
```
（型チェック済み・v44.10）

## 動きと注意点
検出が続いていなければ`GetCurrentTouchData`は失敗します。イベントが1件も届いていないうちは、聞く相手のhandleも手に入りません。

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
| 関数 | 説明 |
| --- | --- |
| [GetCurrentTouchData](GetCurrentTouchData.md) | 触れている最中のemitterの、いまの`touch_data`を返す。検出中でなければ失敗する。 |
