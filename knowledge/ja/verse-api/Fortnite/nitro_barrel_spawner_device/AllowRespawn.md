# nitro_barrel_spawner_device.AllowRespawn

> 要約: バレルが爆発したあと、*RespawnDelay*秒待ってリスポーンすることを許可する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Allows the barrel to respawn after it explodes, waiting *RespawnDelay* seconds.
AllowRespawn<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

allowrespawn_example := class(creative_device):
    @editable
    Device:nitro_barrel_spawner_device = nitro_barrel_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.AllowRespawn()
```
