# hearing_detector_handle.GetCurrentHearingData

> 要約: 聞こえている最中のemitterの、いまの`hearing_data`を返す。検出が続いていなければ失敗する。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 使いどころ
音量が変わる相手に合わせて、NPCの警戒度を少しずつ上げたい、といった使い方に向いています。聞こえ始めと終わりだけで足りるなら、イベントの`DetectionState`を見れば十分です。

## 使い方
イベントの`Detector`から呼び、引数には同じイベントの`Emitter`を渡します。どちらもhandleのままで大丈夫です。

```verse
using { /Verse.org/Perception }
using { /Verse.org/Simulation }

# 聞こえている間、音量を 0.5 秒ごとに表示する
WatchLoudness(Event:hearing_detection_event)<suspends>:void =
    loop:
        if (Data := Event.Detector.GetCurrentHearingData[Event.Emitter]):
            Print("loudness: {Data.Loudness}")
        else:
            break
        Sleep(0.5)
```
（型チェック済み・v44.10）

検出が終わると失敗するので、そのままループの出口になります。

## 動きと注意点
v44.00で検出箱の中にemitterを置いた例では、聞こえたという通知が届かず、この関数を呼ぶ機会がありませんでした。この関数だけに頼らず、通知が届くことを先に確かめておくと安心です。

v43.12までは、同じ名前の関数がdetectorのcomponentにありました。そちらはv44.00で無くなっています。

## 宣言
```verse
# Returns the current hearing_data for the given emitter as heard by this detector.
# Fails if the detector is not currently detecting the given emitter.
GetCurrentHearingData<public>(Emitter:component_handle(hearing_emitter_component))<transacts><decides>:hearing_data = external {}
```

## 関連
- [hearing_detection_event](../hearing_detection_event/README.md)
- [hearing_data](../hearing_data/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
