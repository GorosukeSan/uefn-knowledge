# prop_manipulator_device.ShowProps

> 要約: このデバイスの影響を受けるすべてのプロップを表示する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Shows all props affected by this device.
ShowProps<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- v44.00: `HideProps → ShowProps → ExhaustResources → RestockResources → RestoreHealth → SetResourceOverridesActive → DisableResourceNodeOverrides → Disable → Enable` → `no error`
- v44.00: `HideProps → ShowProps → ExhaustResources → RestockResources → RestoreHealth → Disable → ExhaustResources → Enable → SetResourceOverridesActive → DisableResourceNodeOverrides。イベントの累計` → `| hide: dmg=0 destr=0 harv=0 depl=0 | show: dmg=0 destr=0 harv=0 depl=0 | exhaust: dmg=0 destr=0 harv=0 depl=0 | restock: dmg=0 destr=0 harv=0 depl=0 | heal: dmg=0 destr=0 harv=0 depl=0 | off: dmg=0 destr=0 harv=0 depl=0 | exhaustOff: dmg=0 destr=0 harv=0 depl=0 | on: dmg=0 destr=0 harv=0 depl=0 | over: dmg=0 destr=0 harv=0 depl=0 | overOff: dmg=0 destr=0 harv=0 depl=0 `

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

showprops_example := class(creative_device):
    @editable
    Device:prop_manipulator_device = prop_manipulator_device{}

    OnBegin<override>()<suspends>:void =
        Device.ShowProps()
```
