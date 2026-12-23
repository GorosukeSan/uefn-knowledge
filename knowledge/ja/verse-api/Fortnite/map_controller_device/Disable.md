# map_controller_device.Disable

> 要約: デバイスを無効にする。体験内のすべての`agent`に対して非アクティブになり、トリガー機能とイベントへの反応も止まる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Disables the device.
# Disabling the device will deactivate it for all `agents` in the experience, turn off the trigger functionality, and prevent it from responding to events.
Disable<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `（置いた装置で取り直し）GetCaptureBoxSize → Set(5000)・(-10)・(0) → 読み返し → 戻す → Activate(P) → Deactivate(P) → Disable → Enable` → `default=51.200000 set5000=2500.000000 setNeg=25.000000 set0=25.000000`
- 片側だけ確認（v44.00 実機）: `GetCaptureBoxSize → Set(5000)・(-10)・(0) → 読み返し → 戻す → Activate(P) → Deactivate(P) → Disable → Enable` → `default=0.000000 set5000=0.000000 setNeg=0.000000 set0=0.000000`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disable_example := class(creative_device):
    @editable
    Device:map_controller_device = map_controller_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
