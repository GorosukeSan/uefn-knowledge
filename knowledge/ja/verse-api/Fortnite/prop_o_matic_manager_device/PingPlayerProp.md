# prop_o_matic_manager_device.PingPlayerProp

> 要約: プロップになっている指定プレイヤーを手動でピンする。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Manually ping a specific player if they are currently a prop.
PingPlayerProp<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

pingplayerprop_example := class(creative_device):
    @editable
    Device:prop_o_matic_manager_device = prop_o_matic_manager_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # プロップになっている人をピンする。
        Device.PingPlayerProp(Agent)
```
