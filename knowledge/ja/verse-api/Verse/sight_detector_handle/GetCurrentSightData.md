# sight_detector_handle.GetCurrentSightData

> 要約: 見えている最中のemitterの、いまの`sight_data`を返す。検出が続いていなければ失敗する。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 使いどころ
見つけた相手を目で追い続けるときに使います。`Position`が見えた場所、`DetectorPosition`が見ている側の場所です。見つけた瞬間と見失った瞬間だけで足りるなら、イベントの`DetectionState`を見れば十分です。

## 使い方
イベントの`Detector`から呼び、引数には同じイベントの`Emitter`を渡します。どちらもhandleのままで大丈夫です。

```verse
using { /Verse.org/Perception }
using { /Verse.org/Simulation }

# 見えている間、見えやすさを 0.5 秒ごとに表示する
WatchClarity(Event:sight_detection_event)<suspends>:void =
    loop:
        if (Data := Event.Detector.GetCurrentSightData[Event.Emitter]):
            Print("clarity: {Data.Clarity}")
        else:
            break
        Sleep(0.5)
```
（型チェック済み・v44.10）

検出が終わると失敗するので、そのままループの出口になります。

## 動きと注意点
v44.00で動かしたときは、500 cm前方の箱に対して成功し、`Clarity`は1.0でした。emitterの`PassiveEmissionEnabled`をfalseにすると失敗します。相手を一時的に見えなくすると、見失ったときと同じ扱いになるわけです。

v43.12までは、同じ名前の関数がdetectorのcomponentにありました。そちらはv44.00で無くなっています。

## 宣言
```verse
# Returns the current sight_data for the given emitter as seen by this detector.
# Fails if the detector is not currently detecting the given emitter.
GetCurrentSightData<public>(Emitter:component_handle(sight_emitter_component))<transacts><decides>:sight_data = external {}
```

## 関連
- [sight_detection_event](../sight_detection_event/README.md)
- [sight_data](../sight_data/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
