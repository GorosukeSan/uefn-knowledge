# powerup_device.Despawn

> 要約: このパワーアップを体験からデスポーンさせる。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Despawns this powerup from the experience.
Despawn<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

despawn_example := class(creative_device):
    @editable
    Device:health_powerup_device = health_powerup_device{}

    OnBegin<override>()<suspends>:void =
        Device.Despawn()
```
