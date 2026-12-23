# description_component.OnBeginSimulation

> 要約: （description_component）entity の名前・説明・短い説明を持つ component。シミュレーション開始時に呼ばれる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Presentation`

## 宣言
```verse
OnBeginSimulation<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Name などを入れた description_component を entity に付ける前後` → `beforeAdd(inScene=false simulating=false) afterAdd(inScene=true simulating=true) name="probe name" short="probe short"`

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Presentation }

onbeginsimulation_example := class(description_component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Print("description ready")
```
