# touch_detector_component.OnBeginSimulation

> 要約: シミュレーション開始時に呼ばれる。Meshes が空なら、同じ entity の mesh_component を使う。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
OnBeginSimulation<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `cube の entity に Meshes 空で付ける → Meshes.Length` → `meshesAfterBegin=1 simulating=true`

## 例
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onbeginsimulation_example := class(touch_detector_component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Print("touch detector started")
```
