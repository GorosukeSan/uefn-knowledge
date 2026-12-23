# touch_detector_handle.GetCurrentTouchData

> 要約: 触れている最中の emitter の touch_data を返す（handle はイベントの Detector / Emitter から得る）。触れていなければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
# Return the latest touch_data cached for Emitter. Succeeds while the detector has an open contact with it, fails otherwise. Refreshed on every continuing-collide signal.
GetCurrentTouchData<public>(Emitter:component_handle(touch_emitter_component))<transacts><decides>:touch_data = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `検出箱へ箱を動かし入れる前と、動かし終えた後（重なったまま）` → `before=noevent during=noevent events=[]`

## 仕様
- 実機: 検出箱へ箱を動かし入れる前も重なった後もイベント 0 件で、イベントが 1 件も来なかったので `GetCurrentTouchData` は呼ばれていない（`noevent`）。

## 例
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

OnTouched(Event:touch_detection_event):void =
    # 接触が続いている間だけ成功する
    if (Data := Event.Detector.GetCurrentTouchData[Event.Emitter]):
        Print("touching")
    else:
        Print("接触は終わった")
```
