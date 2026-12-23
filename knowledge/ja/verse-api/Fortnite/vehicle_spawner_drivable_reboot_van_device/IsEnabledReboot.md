# vehicle_spawner_drivable_reboot_van_device.IsEnabledReboot

> 要約: デバイスが有効なら成功し、無効なら失敗する。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Succeeds if the device is enabled, fails if it's disabled.
IsEnabledReboot<override>()<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isenabledreboot_example := class(creative_device):
    @editable
    Device:vehicle_spawner_drivable_reboot_van_device = vehicle_spawner_drivable_reboot_van_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.IsEnabledReboot[]):
            Print("リブートは有効")
        else:
            Print("リブートは無効")
```
