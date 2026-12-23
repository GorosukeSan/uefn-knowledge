# rarity_component.OnBeginSimulation

> 要約: （rarity_component）entity のレア度を表す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
OnBeginSimulation<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `rarity_component{} の既定の Rarity` → `default=other(common?)`

## 仕様
- 付けた直後の `Rarity` は基底 `rarity{}`。`uncommon`・`rare`・`epic`・`legendary` のどれにも当てはまらない（UEFN 実機の記録）。構築時に `Rarity := ...` を渡せば、その値で始まる。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

my_rarity := class(rarity_component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Print("rarity ready")
```
