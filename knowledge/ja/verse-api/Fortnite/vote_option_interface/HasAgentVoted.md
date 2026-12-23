# vote_option_interface.HasAgentVoted

> 要約: `Agent` がこの選択肢に投票済みなら成功し、していなければ失敗する。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Succeeds if `Agent` has voted for this option, fails if not.
HasAgentVoted<public>(Agent:agent)<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 確認済み（v44.00 実機、投票の前後の値と、投票のイベント）: `vote_option_device を vote_option_interface で受け、BeginVote の前と後の CastVote[P]・HasAgentVoted・GetVoteCount・GetVoteGroup・GetOptionDescription → EndVote` → `beforeBegin cast=0 count=0 | after has=0 cast=1 has=1 count=1 group=some desc=[] ev=cast`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

hasagentvoted_example := class(creative_device):
    @editable
    Option:vote_option_device = vote_option_device{}

    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Check(Option, Agent)

    Check(Choice:vote_option_interface, Agent:agent):void =
        if (Choice.HasAgentVoted[Agent]):
            Print("投票済み")
        else:
            Print("未投票")
```
