# fort_playspace.GetTeamCollection

> 要約: 現在の `fort_playspace` の `fort_team_collection` を返す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Playspaces`

## 宣言
```verse
# Get the `fort_team_collection` for the current `fort_playspace`.
GetTeamCollection<public>()<transacts>:fort_team_collection
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 確認済み（v44.00 実機、GetTeam・GetAgents・IsOnTeam が一致）: `GetTeams の数、1 人目のプレイヤーの GetTeam と IsOnTeam、GetAgents の数` → `teams=100 members=1 onTeam=1`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Teams }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 現在の `fort_playspace` の `fort_team_collection` を返す。
getteamcollection_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Playspace := GetPlayspace()
        Value := Playspace.GetTeamCollection()
        Print("GetTeamCollection を取得した")
```
