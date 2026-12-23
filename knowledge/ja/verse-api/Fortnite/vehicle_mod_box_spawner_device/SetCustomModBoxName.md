# vehicle_mod_box_spawner_device.SetCustomModBoxName

> 要約: 箱に出す名前を変える。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Set this device's mod boxes to use the name `Name`
# * The displayed name will not exceed 50 characters.
# * The following characters are disallowed: {, }, <, >, \, /, and |.
SetCustomModBoxName<public>(Name:message):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetCustomModBoxName(文)` → `no error`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setcustommodboxname_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetCustomModBoxName(BoxName)

    BoxName<localizes>:message = "スピードモッド"
```
