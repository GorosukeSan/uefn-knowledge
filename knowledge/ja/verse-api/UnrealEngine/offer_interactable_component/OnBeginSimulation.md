# offer_interactable_component.OnBeginSimulation

> 要約: シミュレーション開始時に呼ばれる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Marketplace`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
OnBeginSimulation<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
