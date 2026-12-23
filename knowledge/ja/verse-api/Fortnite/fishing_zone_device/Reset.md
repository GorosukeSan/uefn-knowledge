# fishing_zone_device.Reset

> 要約: 利用可能回数を *Uses Allowed* の値に戻す。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Resets the number of available uses for this device back to *Uses Allowed*.
(/Fortnite.com/Devices/fishing_zone_device:)Reset<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- v44.00: `Restock → Reset → Disable → Enable` → `no error`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 利用可能回数を *Uses Allowed* の値に戻す。
reset_example := class(creative_device):
    @editable
    Target:fishing_zone_device = fishing_zone_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Reset()
```
