# vote_option_device.HasAgentVoted

> 要約: `Agent` がこの選択肢に投票済みかを調べる。投票していれば成功し、していなければ失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
HasAgentVoted<override>(Agent:agent)<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
<!-- CHK:BEGIN -->
- 確認済み（v44.00 実機、CastVote の成否・HasAgentVoted・GetVoteCount・CastVoteEvent が一致（上限 1 で 2 回目は失敗））: `グループの値 → BeginVote → 選択肢の GetVoteGroup・CastVote(P)・HasAgentVoted・GetVoteCount・2 回目の CastVote → EndVote、イベントの並び` → `max=1 time=0.000000 options=1 q=[] optionGroup=some desc=[] | before voted=0 count=0 castBeforeBegin=0 | cast=1 voted=1 count=1 | castAgain=0 count=1 | ev=begin,cast,win,end`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

hasagentvoted_example := class(creative_device):
    @editable
    Device:vote_option_device = vote_option_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Device.HasAgentVoted[Agent]):
            Print("投票済み")
        else:
            Print("未投票")
```
