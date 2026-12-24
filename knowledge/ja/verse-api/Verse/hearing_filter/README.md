# hearing_filter
> 要約: 音のイベントを受け取るかどうかを決める関数の型です。[hearing_detector_component](../hearing_detector_component/README.md)の`Subscribe`に渡します。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 使いどころ
関数が成功したイベントだけが届きます。小さな音を無視する、足音には反応せず爆発にだけ反応する、といった聞き分けをここに書きます。

## 使い方
60デシベルを超える音だけを受け取ります。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

loud_sound_component<public> := class<final_super>(component):
    var Subscription:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Detector := Entity.GetComponent[hearing_detector_component]):
            set Subscription = option{Detector.Subscribe(Entity, OnlyLoud)}

    OnEndSimulation<override>():void =
        if (Active := Subscription?):
            Active.Cancel()
        set Subscription = false
        (super:)OnEndSimulation()

    OnlyLoud(Event:hearing_detection_event)<decides><reads>:void =
        Event.HearingData.Loudness > 60.0
```

## 動きと注意点
`Loudness`は、聞こえた大きさではなく音源での大きさです。遠さも条件にしたいときは、`HearingData.Position`との距離を一緒に調べます。

`<reads>`なので、中で変数を書き換えられません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Predicate invoked per `hearing_detection_event`.
# The event is delivered to the subscriber only when the filter succeeds.
hearing_filter<public> := type {_(:hearing_detection_event)<decides><reads>:void}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 関連
- [hearing_detector_component](../hearing_detector_component/README.md)
- [hearing_detection_event](../hearing_detection_event/README.md)
- [hearing_data](../hearing_data/README.md)
