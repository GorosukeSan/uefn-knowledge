# hearing_detector_component.OnSimulate

> 要約: シミュレーション中に動く処理。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
OnSimulate<override>()<suspends>:void = external {}
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `emitter を置かずに購読して 0.3 秒` → `simulating=true events=[]`

## 仕様
- 実機: emitter を置かずに購読して 0.3 秒待つと `simulating=true events=[]`（`OnSimulate` が動いている間のイベントは 0 件）。

## 例
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onsimulate_example := class(hearing_detector_component):
    OnSimulate<override>()<suspends>:void =
        (super:)OnSimulate()
        Print("hearing detector simulating")
```
