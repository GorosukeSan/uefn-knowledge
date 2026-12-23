# reboot_van_interface.DisableReboot

> 要約: デバイスを無効にする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Disable the device.
DisableReboot<public>():void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `リブートバンを reboot_van_interface で受け、IsEnabledReboot → DisableReboot → EnableReboot` → `1>0>1 rechargeLength 30.000000>12.000000>30.000000`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disablereboot_example := class(creative_device):
    @editable
    Van:reboot_van_device = reboot_van_device{}

    OnBegin<override>()<suspends>:void =
        Configure(Van)

    Configure(Interface:reboot_van_interface):void =
        Interface.DisableReboot()
```
