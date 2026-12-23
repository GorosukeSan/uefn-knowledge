# stackable_component.OnEndSimulation

> 要約: シミュレーション終了時に呼ばれる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
OnEndSimulation<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `StackSize 4 で RemoveFromEntity → 値と、その後の SetStackSize(7)` → `afterRemove(inScene=false simulating=false) size=4 setAfterRemove=7`

## 仕様
- 外した後も値は残り、`SetStackSize` も効く。`StackSize` 4 で外すと `size=4`、そのあと `SetStackSize(7)` で `7`（UEFN 実機の記録: `afterRemove(inScene=false simulating=false) size=4 setAfterRemove=7`）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

my_stackable := class(basic_stackable_component):
    OnEndSimulation<override>():void =
        Print("stackable removed with {StackSize}")
        (super:)OnEndSimulation()
```
