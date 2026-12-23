# fort_team_collection.IsOnTeam

> 要約: `InAgent`が`InTeam`に所属していれば成功する。所属していない場合、または`InTeam`がこの`fort_team_collection`に含まれない場合は失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Teams`

## 宣言
```verse
# Succeeds if `InAgent` is on `InTeam`.
# Fails if:
# * `InAgent` is not on `InTeam`.
# * `InTeam` is not part of the `fort_team_collection`.
IsOnTeam<public>(InAgent:agent, InTeam:team)<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `全チームで IsOnTeam[] を試す（入っているチームの番号）` → `onTeams=-0 notOn=-123456789101112131415161718192021222324252627282930313233343536373839404142434445464748495051525354555657585960616263646566676869707172737475767778798081828384858687888990919293949596979899`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# ボタンを押した agent が最初のチームにいるかを調べる。
isonteam_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Teams := GetPlayspace().GetTeamCollection()
        if (FirstTeam := Teams.GetTeams()[0]):
            if (Teams.IsOnTeam[Agent, FirstTeam]):
                Print("最初のチームにいる")
            else:
                Print("最初のチームにはいない")
```
