# vote_option_interface.GetVoteGroup

> 要約: この選択肢に対応するグループデバイスがあれば `?vote_group_device` として返す。グループに属していない場合や、同じ ID のグループデバイスがない場合は失敗する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the group device this option corresponds to, if any.
# Fails if the option is not in a group, or there is no corresponding group device with the same ID.
GetVoteGroup<public>():?vote_group_device
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `vote_option_device を vote_option_interface で受け、BeginVote の前と後の CastVote[P]・HasAgentVoted・GetVoteCount・GetVoteGroup・GetOptionDescription → EndVote` → `beforeBegin cast=0 count=0 | after has=0 cast=1 has=1 count=1 group=some desc=[] ev=cast`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

getvotegroup_example := class(creative_device):
    @editable
    Option:vote_option_device = vote_option_device{}

    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Check(Option, Agent)

    Check(Choice:vote_option_interface, Agent:agent):void =
        Group := Choice.GetVoteGroup()
        if (Found := Group?):
            Found.BeginVote()
```
