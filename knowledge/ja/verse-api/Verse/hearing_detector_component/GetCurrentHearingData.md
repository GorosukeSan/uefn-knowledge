# hearing_detector_component.GetCurrentHearingData

> 要約: 聞こえている最中のemitterの`hearing_data`を返す、v43.12までの関数。v44.00からは、イベントの`Detector`にある同じ名前の関数を使う。
> 対象: UEFN v43.12 ／ モジュール: `/Verse.org/Perception`

v44.00のdigestから無くなりました。代わりは[hearing_detector_handle.GetCurrentHearingData](../hearing_detector_handle/GetCurrentHearingData.md)です。

## 書き換え方
機能が消えたのではなく、置き場所が変わっています。前はdetectorのcomponentに直接聞いていましたが、v44.00からは、届いたイベントの`Detector`に聞きます。

引数も、emitterのcomponentそのものではなく`component_handle(hearing_emitter_component)`になりました。イベントの`Emitter`がちょうどこの型なので、そのまま渡せます。

あとから何度も値を見たい場合は、イベントを変数に残しておきます。

```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 最後に聞こえ始めた相手の、いまの音量を答える
loudness_reader_component<public> := class<final_super>(component):

    var LastEvent:?hearing_detection_event = false

    # detector の Subscribe で、この entity を受け手にしておく
    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Hearing := hearing_detection_event[SceneEvent]):
            case (Hearing.DetectionState):
                sense_detection_state.Active => set LastEvent = option{Hearing}
                sense_detection_state.Inactive => set LastEvent = false
                _ => {}
        false

    # もう聞こえていなければ失敗する
    CurrentLoudness()<decides><transacts>:float =
        Hearing := LastEvent?
        Hearing.Detector.GetCurrentHearingData[Hearing.Emitter].Loudness
```
（型チェック済み・v44.10）

## 動きと注意点
検出が続いている間だけ成功します。始まる前と終わったあとは失敗するので、`if`の条件の中で呼んでください。

v43.12で動かしたときは、検出箱の中にemitterを置いていても失敗しました。通知を受け取っていない間は、値が取れるとは限りません。

## 宣言（v43.12まで）
```verse
# Returns the current hearing_data for the given emitter as heard by this detector.
# Fails if the detector is not currently detecting the given emitter.
GetCurrentHearingData<public>(Emitter:hearing_emitter_component)<transacts><decides>:hearing_data = external {}
```

## 関連
- [hearing_detection_event](../hearing_detection_event/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
