# offer_interactable_component.OnSucceed

> 要約: インタラクションが成功したときに `Agent` を渡して呼ばれる。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Marketplace`

## 宣言
```verse
OnSucceed<protected>(Agent:agent):void = external {}
```

## 性質（宣言から）
- `<protected>`: 派生クラスの中からだけ呼べる
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- `<protected>` のため、派生クラスの中からだけ呼べる。

## 例
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

onsucceed_example := class(offer_interactable_component):
    OnSucceed<override>(Agent:agent):void =
        (super:)OnSucceed(Agent)
        Print("purchase done")
```
