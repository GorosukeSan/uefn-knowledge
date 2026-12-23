# hearing_detector_component.OnEndSimulation

> 要約: シミュレーション終了時に呼ばれる（知覚システムから外す）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
OnEndSimulation<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `聞こえている状態で detector を RemoveFromEntity → イベントと GetCurrentHearingData` → `beforeRemove=[] afterRemove=[] currentAfterRemove=noevent`

## 仕様
- 実機: 聞こえている状態で detector を `RemoveFromEntity` しても、前後ともイベント `[]`、`GetCurrentHearingData` は `noevent`（イベントが無いので値を読んでいない）。

## 例
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onendsimulation_example := class(hearing_detector_component):
    OnEndSimulation<override>():void =
        Print("hearing detector stopping")
        (super:)OnEndSimulation()
```
