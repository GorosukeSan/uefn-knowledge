# icon_component.OnEndSimulation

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
- 片側だけ確認（v44.00 実機）: `icon_component を付けた entity を RemoveFromParent` → `afterRemoveEntity(inScene=false simulating=false)`

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Presentation }

onendsimulation_example := class(icon_component):
    OnEndSimulation<override>():void =
        Print("icon ending")
        (super:)OnEndSimulation()
```
