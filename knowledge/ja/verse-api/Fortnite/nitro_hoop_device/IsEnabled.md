# nitro_hoop_device.IsEnabled

> 要約: デバイスが現在有効なら成功する（`<decides>`）。クールダウン中や手動で無効にされている場合は有効ではない。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Succeeds if the device is currently enabled.
# The device is not enabled if it is in the cooldown state, or has otherwise been manually disabled.
IsEnabled<public>()<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isenabled_example := class(creative_device):
    @editable
    Device:nitro_hoop_device = nitro_hoop_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.IsEnabled[]):
            Print("フープは有効")
        else:
            Print("フープは無効かクールダウン中")
```
