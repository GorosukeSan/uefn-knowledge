# sight_detector_component.GetCurrentSightData

> 要約: 見えている最中のemitterの`sight_data`を返す、v43.12までの関数。v44.00からは、イベントの`Detector`にある同じ名前の関数を使う。
> 対象: UEFN v43.12 ／ モジュール: `/Verse.org/Perception`

v44.00のdigestから無くなりました。代わりは[sight_detector_handle.GetCurrentSightData](../sight_detector_handle/GetCurrentSightData.md)です。

## 書き換え方
機能が消えたのではなく、置き場所が変わっています。前はdetectorのcomponentに直接聞いていましたが、v44.00からは、届いたイベントの`Detector`に聞きます。

引数も、emitterのcomponentそのものではなく`component_handle(sight_emitter_component)`になりました。イベントの`Emitter`がちょうどこの型なので、そのまま渡せます。

あとから何度も値を見たい場合は、イベントを変数に残しておきます。

```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 最後に見え始めた相手の、いまの見えやすさを答える
clarity_reader_component<public> := class<final_super>(component):

    var LastEvent:?sight_detection_event = false

    # detector の Subscribe で、この entity を受け手にしておく
    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Sight := sight_detection_event[SceneEvent]):
            case (Sight.DetectionState):
                sense_detection_state.Active => set LastEvent = option{Sight}
                sense_detection_state.Inactive => set LastEvent = false
                _ => {}
        false

    # もう見えていなければ失敗する
    CurrentClarity()<decides><transacts>:float =
        Sight := LastEvent?
        Sight.Detector.GetCurrentSightData[Sight.Emitter].Clarity
```
（型チェック済み・v44.10）

## 動きと注意点
検出が続いている間だけ成功します。始まる前と終わったあとは失敗するので、`if`の条件の中で呼んでください。

v43.12で動かしたときは、500 cm前方の箱に対して成功し、`Clarity`は1.0でした。その箱の`PassiveEmissionEnabled`をfalseにすると、失敗に変わりました。

## 宣言（v43.12まで）
```verse
# Returns the current sight_data for the given emitter as seen by this detector.
# Fails if the detector is not currently detecting the given emitter.
GetCurrentSightData<public>(Emitter:sight_emitter_component)<transacts><decides>:sight_data = external {}
```

## 関連
- [sight_detection_event](../sight_detection_event/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
