# nitro_barrel_spawner_device.DisallowRespawn

> 要約: バレルがリスポーンしないようにする。*RespawnDelay*のカウントダウンは始まらず、すでに始まっていても終了時にリスポーンしない。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Prevents the barrel from respawning.The *RespawnDelay* countdown will not start. If the countdown has already started, the barrel will not respawn when it ends.
DisallowRespawn<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
