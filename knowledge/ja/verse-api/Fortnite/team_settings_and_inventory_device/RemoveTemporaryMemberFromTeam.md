# team_settings_and_inventory_device.RemoveTemporaryMemberFromTeam

> 要約: `agent` を一時チームから外し、一時チームに入る前に所属していたチームへ戻す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Removes the `agent` from its Temporary Team.
# Decides based on whether the `agent` was on a Temporary Team.
# This will return them to the team they were on before they joined a Temporary Team
RemoveTemporaryMemberFromTeam<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

removetemporarymemberfromteam_example := class(creative_device):
    @editable
    Device:team_settings_and_inventory_device = team_settings_and_inventory_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.RemoveTemporaryMemberFromTeam(Agent)
```
