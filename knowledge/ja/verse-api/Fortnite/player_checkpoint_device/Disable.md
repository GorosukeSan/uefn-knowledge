# player_checkpoint_device.Disable

> 要約: このデバイスを無効にする。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Disables this device.
Disable<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- v44.00: `IsRegistered・GetRegisteredAgents → Register(P) → 同じもの → Disable → Enable` → `before in=0 n=0 | register in=1 n=1`
<!-- CHK:BEGIN -->
- v44.00: `Disable 中に Register → IsRegistered → Enable → Register × 2 → GetRegisteredAgents。イベントの累計` → `off: reg=0 n=0 on: reg=1 n=1 again: n=2 first=1 perAgent=1`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disable_example := class(creative_device):
    @editable
    Device:player_checkpoint_device = player_checkpoint_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
