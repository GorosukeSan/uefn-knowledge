# particle_system_component.Stop

> 要約: パーティクルの再生を止める。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
Stop<native><public>()<predicts>:void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Stop の後の IsEnabled・Enabled（Stop が有効状態を変えるか）` → `none in level`

## 例
```verse
using { /Verse.org/SceneGraph }

Halt(P:particle_system_component):void =
    P.Stop()
```
