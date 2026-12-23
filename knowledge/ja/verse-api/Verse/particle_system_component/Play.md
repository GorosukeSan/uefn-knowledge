# particle_system_component.Play

> 要約: パーティクルの再生を始める。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
Play<native><public>()<predicts>:void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Stop → Play の後の IsEnabled・AutoPlay（再生中かを返す API は無い）` → `none in level`

## 仕様
- 戻り値 `void`。再生中かどうかを返す API は無い（UEFN 実機の記録）。

## 例
```verse
using { /Verse.org/SceneGraph }

Burst(P:particle_system_component):void =
    P.Stop()
    P.Play()
```
