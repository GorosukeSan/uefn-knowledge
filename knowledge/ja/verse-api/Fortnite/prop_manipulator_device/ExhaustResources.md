# prop_manipulator_device.ExhaustResources

> 要約: このデバイスの影響を受けるすべてのプロップのリソースを空にする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Empties the resources of all props affected by this device.
ExhaustResources<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `HideProps → ShowProps → ExhaustResources → RestockResources → RestoreHealth → SetResourceOverridesActive → DisableResourceNodeOverrides → Disable → Enable` → `no error`
- 片側だけ確認（v44.00 実機）: Verse からの ExhaustResources・HideProps などでは、DamagedEvent・HarvestingEvent・ResourceDepletionEvent は出ない（対象の小道具が範囲に無い状態）。
- 片側だけ確認（v44.00 実機）: `HideProps → ShowProps → ExhaustResources → RestockResources → RestoreHealth → Disable → ExhaustResources → Enable → SetResourceOverridesActive → DisableResourceNodeOverrides。イベントの累計` → `| hide: dmg=0 destr=0 harv=0 depl=0 | show: dmg=0 destr=0 harv=0 depl=0 | exhaust: dmg=0 destr=0 harv=0 depl=0 | restock: dmg=0 destr=0 harv=0 depl=0 | heal: dmg=0 destr=0 harv=0 depl=0 | off: dmg=0 destr=0 harv=0 depl=0 | exhaustOff: dmg=0 destr=0 harv=0 depl=0 | on: dmg=0 destr=0 harv=0 depl=0 | over: dmg=0 destr=0 harv=0 depl=0 | overOff: dmg=0 destr=0 harv=0 depl=0 `

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

exhaustresources_example := class(creative_device):
    @editable
    Device:prop_manipulator_device = prop_manipulator_device{}

    OnBegin<override>()<suspends>:void =
        Device.ExhaustResources()
```
