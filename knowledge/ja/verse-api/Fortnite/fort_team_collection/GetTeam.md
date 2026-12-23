# fort_team_collection.GetTeam

> 要約: `InAgent`が所属する`team`を返す。`InAgent`がこの`fort_team_collection`のチームに所属していない場合は失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Teams`

## 宣言
```verse
# Get the `team` that `InAgent` is on.
# Fails if `InAgent` is not on a team in this `fort_team_collection`.
GetTeam<public>(InAgent:agent)<transacts><decides>:team
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `1 人目のプレイヤーで GetTeam[]` → `teams=100 getTeam=team`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `InAgent`が所属する`team`を返す。
getteam_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Teams := GetPlayspace().GetTeamCollection()
        if (Result := Teams.GetTeam[Agent]):
            Print("GetTeam で値が取れた")
        else:
            Print("GetTeam が失敗した")
```
