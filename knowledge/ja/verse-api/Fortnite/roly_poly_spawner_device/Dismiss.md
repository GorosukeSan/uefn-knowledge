# roly_poly_spawner_device.Dismiss

> 要約: アクティブなローリーポリーがいれば解除する。`AutomaticRespawn` が `true` なら、`RespawnDelay` 秒のリスポーンタイマーが作られる。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Dismiss the active Roly Poly if present.
# If 'AutomaticRespawn' is true, a respawn timer for 'RespawnDelay' seconds will be created.
Dismiss<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

dismiss_example := class(creative_device):
    @editable
    Device:roly_poly_spawner_device = roly_poly_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.Dismiss()
```
