# particle_system_component.Disable

> 要約: パーティクルを無効にする（Enabled が false になる）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Disables the simulation and rendering of this `particle_system`.
Disable<override><native>():void
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `レベル内の particle_system_component を Disable → IsEnabled と Enabled` → `none in level`

## 例
```verse
using { /Verse.org/SceneGraph }

Silence(P:particle_system_component):void =
    P.Disable()
```
