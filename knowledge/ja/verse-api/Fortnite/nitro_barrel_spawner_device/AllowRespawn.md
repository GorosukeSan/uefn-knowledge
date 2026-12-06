# nitro_barrel_spawner_device.AllowRespawn

> 要約: バレルが爆発したあと、*RespawnDelay*秒待ってリスポーンすることを許可する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Allows the barrel to respawn after it explodes, waiting *RespawnDelay* seconds.
AllowRespawn<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
