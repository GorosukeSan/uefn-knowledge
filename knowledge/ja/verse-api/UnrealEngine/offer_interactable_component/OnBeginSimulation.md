# offer_interactable_component.OnBeginSimulation

> 要約: シミュレーション開始時に呼ばれる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Marketplace`

## 宣言
```verse
OnBeginSimulation<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `シーンの外 → entity に付けて 0.3 秒 → CanInteract・InteractMessage・SucceededEventHandle → Disable（買う操作はしない）` → `offScene can=ok handle=none | inScene can=ok handle=some msg=Inspect offer name / <img id="MTXIcon"/> 100 | disabled can=ok`

## 例
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

onbeginsimulation_example := class(offer_interactable_component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Print("offer ready")
```
