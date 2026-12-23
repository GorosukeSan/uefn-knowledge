# hearing_detector_handle.GetCurrentHearingData

> 要約: detector がいま聞いている emitter の hearing_data を返す（handle はイベントの Detector / Emitter から得る）。聞こえていなければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
# Returns the current hearing_data for the given emitter as heard by this detector.
# Fails if the detector is not currently detecting the given emitter.
GetCurrentHearingData<public>(Emitter:component_handle(hearing_emitter_component))<transacts><decides>:hearing_data = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `検出箱の中の emitter / PassiveEmissionEnabled を false にした後` → `inside=noevent passiveOff=noevent`

## 仕様
- 実機（v44.00）: 検出箱の中の emitter でも `PassiveEmissionEnabled` を false にした後でも `noevent`（イベントが届かず呼べていない）。

## 例
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

OnHeard(Event:hearing_detection_event):void =
    # 検知イベントの detector と emitter から、いま聞こえている値を引き直す
    if (Data := Event.Detector.GetCurrentHearingData[Event.Emitter]):
        Print("loudness: {Data.Loudness}")
    else:
        Print("もう聞こえていない")
```
