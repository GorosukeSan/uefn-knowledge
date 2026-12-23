# nitro_hoop_device.AllowCooldown

> 要約: プレイヤーまたは乗り物が作動させた後、デバイスがクールダウン状態に入ることを許可する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Allow the device to enter the cooldown state after a player or vehicle triggers it.
AllowCooldown<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

allowcooldown_example := class(creative_device):
    @editable
    Device:nitro_hoop_device = nitro_hoop_device{}

    OnBegin<override>()<suspends>:void =
        Device.AllowCooldown()
```
