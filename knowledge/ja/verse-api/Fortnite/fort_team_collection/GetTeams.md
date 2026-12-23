# fort_team_collection.GetTeams

> 要約: チームの一覧。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Teams`

## 宣言
```verse
# Returns an array of all the `team`s known to this `fort_team_collection`
GetTeams<public>()<transacts>:[]team
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `GetTeams の数と、プレイヤーのチームの番号` → `teams=100 myTeam=0`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# プレイスペースにあるチームの一覧を取る。
getteams_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        Teams := GetPlayspace().GetTeamCollection()
        AllTeams := Teams.GetTeams()
        Print("チーム数: {AllTeams.Length}")
```
