# team_settings_and_inventory_device.RemoveTemporaryMembersFromTeam

> 要約: このデバイスの Team Setting Value に対応する一時チームのメンバー全員を、元のチームへ戻す。デバイスが All に設定されている場合は、すべての一時チームのメンバーを元のチームへ戻す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns all temporary team members for this Device's Team Setting Value back to their original Teams.
# If the device is configured to All, then this function will remove all Temporary Team members from any Temporary Team they are on, returning them to their original team.
RemoveTemporaryMembersFromTeam<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

removetemporarymembersfromteam_example := class(creative_device):
    @editable
    Device:team_settings_and_inventory_device = team_settings_and_inventory_device{}

    OnBegin<override>()<suspends>:void =
        Device.RemoveTemporaryMembersFromTeam()
```
