# vehicle_mod_box_spawner_device.SetCustomPlayerTooltipText

> 要約: プレイヤーに出す説明文を変える。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Set the `Text` of the tooltip that appears when a player gets close to the mod box without a vehicle.
# * The displayed text will not exceed 50 characters.
# * The following characters are disallowed: {, }, <, >, \, /, and |.
SetCustomPlayerTooltipText<public>(Text:message):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetCustomPlayerTooltipText(文)` → `no error`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setcustomplayertooltiptext_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetCustomPlayerTooltipText(Tooltip)

    Tooltip<localizes>:message = "壊して車を強化"
```
