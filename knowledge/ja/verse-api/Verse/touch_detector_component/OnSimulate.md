# touch_detector_component.OnSimulate

> 要約: シミュレーション中に動く処理（購読者が付いたら衝突の監視を始める）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
OnSimulate<override>()<suspends>:void = external {}
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `購読して 0.3 秒、何も触れない状態` → `simulating=true meshes=1 events=[]`

## 例
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onsimulate_example := class(touch_detector_component):
    OnSimulate<override>()<suspends>:void =
        (super:)OnSimulate()
        Print("touch detector simulating")
```
