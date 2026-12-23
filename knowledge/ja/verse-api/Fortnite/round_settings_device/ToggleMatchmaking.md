# round_settings_device.ToggleMatchmaking

> 要約: `EnableMatchmaking` と `DisableMatchmaking` を切り替える。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Toggles between `EnableMatchmaking` and `DisableMatchmaking`.
ToggleMatchmaking<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

togglematchmaking_example := class(creative_device):
    @editable
    Device:round_settings_device = round_settings_device{}

    OnBegin<override>()<suspends>:void =
        Device.ToggleMatchmaking()
```
