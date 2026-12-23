# timer_device.Enable

> 要約: タイマーを有効にする。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Enables this device for `Agent`.
Enable<public>(Agent:agent):void = external {}

# Enables this device.
Enable<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- v44.00: `Disable → Enable → Start → 0.5 秒後` → `activeAfterEnableStart=59.499123`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

enable_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.Enable()
        Device.Start()
```
