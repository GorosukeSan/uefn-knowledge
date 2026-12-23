# particle_system_component.Enable

> 要約: パーティクルを有効にする（Enabled が true になる）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Enables the simulation and rendering of this `particle_system`.
Enable<override><native>():void
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Disable → Enable → IsEnabled と Enabled` → `none in level`

## 例
```verse
using { /Verse.org/SceneGraph }

Revive(P:particle_system_component):void =
    P.Enable()
    P.Play()
```
