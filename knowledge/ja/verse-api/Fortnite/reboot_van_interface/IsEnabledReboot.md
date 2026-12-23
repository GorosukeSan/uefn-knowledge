# reboot_van_interface.IsEnabledReboot

> 要約: デバイスが有効なら成功し、無効なら失敗する。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Succeeds if the device is enabled, fails if it's disabled.
IsEnabledReboot<public>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `リブートバンを reboot_van_interface で受け、IsEnabledReboot → DisableReboot → EnableReboot` → `1>0>1 rechargeLength 30.000000>12.000000>30.000000`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isenabledreboot_example := class(creative_device):
    @editable
    Van:reboot_van_device = reboot_van_device{}

    OnBegin<override>()<suspends>:void =
        Configure(Van)

    Configure(Interface:reboot_van_interface):void =
        if (Interface.IsEnabledReboot[]):
            Print("リブートは有効")
        else:
            Print("リブートは無効")
```
