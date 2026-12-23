# hearing_detector_component.OnBeginSimulation

> 要約: シミュレーション開始時に呼ばれる（detector を知覚システムに登録する）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
OnBeginSimulation<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `entity に付ける前と後で RegisterDetector[]（登録済みなら失敗）` → `registerBeforeAdd=ok registerAfterAdd=ok`

## 仕様
- 実機: 付ける前も付けた後も `RegisterDetector[]` は成功した。emitter（付けた後は失敗＝登録済み）と違い、購読者のいない detector は `OnBeginSimulation` では登録されないことと一致する。

## 例
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onbeginsimulation_example := class(hearing_detector_component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Print("hearing detector started")
```
