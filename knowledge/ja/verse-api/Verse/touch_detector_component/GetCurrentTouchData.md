# touch_detector_component.GetCurrentTouchData

> 要約: 触れている最中のemitterの`touch_data`を返す、v43.12までの関数。v44.00からは、イベントの`Detector`にある同じ名前の関数を使う。
> 対象: UEFN v43.12 ／ モジュール: `/Verse.org/Perception`

v44.00のdigestから無くなりました。代わりは[touch_detector_handle.GetCurrentTouchData](../touch_detector_handle/GetCurrentTouchData.md)です。

## 書き換え方
機能が消えたのではなく、置き場所が変わっています。前はdetectorのcomponentに直接聞いていましたが、v44.00からは、届いたイベントの`Detector`に聞きます。

引数も、emitterのcomponentそのものではなく`component_handle(touch_emitter_component)`になりました。イベントの`Emitter`がちょうどこの型なので、そのまま渡せます。

あとから何度も値を見たい場合は、イベントを変数に残しておきます。

```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 最後に触れ始めた相手との、いまの接触を答える
contact_reader_component<public> := class<final_super>(component):

    var LastEvent:?touch_detection_event = false

    # detector の Subscribe で、この entity を受け手にしておく
    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Touch := touch_detection_event[SceneEvent]):
            case (Touch.DetectionState):
                sense_detection_state.Active => set LastEvent = option{Touch}
                sense_detection_state.Inactive => set LastEvent = false
                _ => {}
        false

    # もう離れていれば失敗する
    CurrentContact()<decides><transacts>:collision_hit =
        Touch := LastEvent?
        Touch.Detector.GetCurrentTouchData[Touch.Emitter].Hit
```
（型チェック済み・v44.10）

## 動きと注意点
検出が続いている間だけ成功します。始まる前と終わったあとは失敗するので、`if`の条件の中で呼んでください。

v43.12で動かしたときは、箱を重ねる前も、重ねたままの間も失敗しました。`touch_emitter_component`を付けたキャラクターを立たせた場合も同じです。どちらも触れたという通知が来ていないので、値もありません。

## 宣言（v43.12まで）
```verse
# /Verse.org/Perception/touch_detector_component
# Return the latest touch_data cached for Emitter. Succeeds while this detector has an open contact with it, fails otherwise.
# Refreshed on every continuing-collide signal.
GetCurrentTouchData<public>(Emitter:touch_emitter_component)<transacts><decides>:touch_data = external {}
```

## 関連
- [touch_detection_event](../touch_detection_event/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
