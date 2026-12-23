# team_settings_and_inventory_device.GetTeamMembers

> 要約: このデバイスで定義されたチームに現在所属しているエージェントの配列を返す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns an array of agents that are currently of the team defined by this device.
GetTeamMembers<public>()<reads>:[]agent = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、IsOnTeam・fort_team_collection の GetTeam と一致）: `GetTeamMembers の数と IsOnTeam(P)、fort_team_collection の GetTeam との比較` → `members=1 isOnTeam=1 playerTeamIndex0=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getteammembers_example := class(creative_device):
    @editable
    Device:team_settings_and_inventory_device = team_settings_and_inventory_device{}

    OnBegin<override>()<suspends>:void =
        Members := Device.GetTeamMembers()
        Print("チームの人数: {Members.Length}")
```
