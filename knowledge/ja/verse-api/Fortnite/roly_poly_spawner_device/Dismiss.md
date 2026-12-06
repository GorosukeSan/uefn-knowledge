# roly_poly_spawner_device.Dismiss

> 要約: アクティブなローリーポリーがいれば解除する。`AutomaticRespawn` が `true` なら、`RespawnDelay` 秒のリスポーンタイマーが作られる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Dismiss the active Roly Poly if present.
# If 'AutomaticRespawn' is true, a respawn timer for 'RespawnDelay' seconds will be created.
Dismiss<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
