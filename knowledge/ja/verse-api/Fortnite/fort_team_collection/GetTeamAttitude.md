# fort_team_collection.GetTeamAttitude

> 要約: 2 つのチーム（または agent）の関係（Friendly / Neutral / Hostile）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Teams`

## 宣言
```verse
# Returns the `team_attitude` between `Team1` and `Team2`.
# Fails if:
# * `Team1` is not in this `fort_team_collection`.
# * `Team2` is not in this `fort_team_collection`.
GetTeamAttitude<public>(Team1:team, Team2:team)<transacts><decides>:team_attitude

# Returns the `team_attitude` between `Agent1` and `Agent2`.
# Fails if:
# * `Agent1` is not on a team in this `fort_team_collection`.
# * `Agent2` is not on a team in this `fort_team_collection`.
GetTeamAttitude<public>(Agent1:agent, Agent2:agent)<transacts><decides>:team_attitude
```

- オーバーロード: 2 個

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `自分同士 / チーム 0 とチーム 1 の GetTeamAttitude` → `self=Friendly team0vs1=Hostile`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 最初の 2 つのチームの関係（味方・敵・中立）を調べる。
getteamattitude_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        Teams := GetPlayspace().GetTeamCollection()
        AllTeams := Teams.GetTeams()
        if (A := AllTeams[0], B := AllTeams[1], Attitude := Teams.GetTeamAttitude[A, B]):
            Print("チーム間の関係が取れた")
        else:
            Print("関係が取れなかった")
```
