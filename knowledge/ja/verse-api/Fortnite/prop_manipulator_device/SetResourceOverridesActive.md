# prop_manipulator_device.SetResourceOverridesActive

> 要約: *Override Resource* オプションを *Yes* にする。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the *Override Resource* option to *Yes*.
SetResourceOverridesActive<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- v44.00: `HideProps → ShowProps → ExhaustResources → RestockResources → RestoreHealth → SetResourceOverridesActive → DisableResourceNodeOverrides → Disable → Enable` → `no error`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setresourceoverridesactive_example := class(creative_device):
    @editable
    Device:prop_manipulator_device = prop_manipulator_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetResourceOverridesActive()
```
