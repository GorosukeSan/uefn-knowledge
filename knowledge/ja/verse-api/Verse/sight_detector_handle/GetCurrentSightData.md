# sight_detector_handle.GetCurrentSightData

> 要約: detector がいま見ている emitter の sight_data を返す（handle はイベントの Detector / Emitter から得る）。見えていなければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
# Returns the current sight_data for the given emitter as seen by this detector.
# Fails if the detector is not currently detecting the given emitter.
GetCurrentSightData<public>(Emitter:component_handle(sight_emitter_component))<transacts><decides>:sight_data = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `前方 500 の箱 / PassiveEmissionEnabled を false にした後` → `inCone=clarity=1.000000 pos=(L=-1200.000000,U=2000.000000,F=500.000000) passiveOff=fail`

## 仕様
- 実機: 前方 500 の箱で成功（`clarity=1.000000 pos=(L=-1200,U=2000,F=500)`）、`PassiveEmissionEnabled` を false にした後で失敗（`passiveOff=fail`）。

## 例
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

OnSeen(Event:sight_detection_event):void =
    if (Data := Event.Detector.GetCurrentSightData[Event.Emitter]):
        Print("clarity: {Data.Clarity}")
    else:
        Print("もう見えていない")
```
