# firefly_spawner_device.Respawn

> 要約: 新しいホタルをスポーンする。以前のホタルは新規スポーンの前に破棄される。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Spawns new fireflies. The previous fireflies will be destroyed before a new fireflies spawn.
(/Fortnite.com/Devices/firefly_spawner_device:)Respawn<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
