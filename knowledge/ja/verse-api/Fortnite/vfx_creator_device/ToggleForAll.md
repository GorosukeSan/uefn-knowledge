# vfx_creator_device.ToggleForAll

> 要約: `BeginForAll` と `EndForAll` を切り替える。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Toggles between `BeginForAll` and `EndForAll`.
ToggleForAll<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- v44.00: `ToggleForAll ×2` → `no error`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

toggleforall_example := class(creative_device):
    @editable
    Device:vfx_creator_device = vfx_creator_device{}

    OnBegin<override>()<suspends>:void =
        Device.ToggleForAll()
```
