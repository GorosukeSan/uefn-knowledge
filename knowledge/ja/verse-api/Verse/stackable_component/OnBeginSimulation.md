# stackable_component.OnBeginSimulation

> 要約: シミュレーション開始時に呼ばれる（stackable の設定を始める）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
OnBeginSimulation<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `basic_stackable_component{} を entity に付ける前後の状態と既定の StackSize・MaxStackSize` → `beforeAdd(inScene=false simulating=false size=1) afterAdd(inScene=true simulating=true size=1 max=1)`

## 仕様
- 付ける前は `inScene=false simulating=false`、付けた後は `inScene=true simulating=true`。既定の `StackSize=1`・`MaxStackSize=1`（UEFN 実機の記録）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

my_stackable := class(basic_stackable_component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Print("stackable ready: {StackSize}/{if (M := MaxStackSize?) then "{M}" else "∞"}")
```
