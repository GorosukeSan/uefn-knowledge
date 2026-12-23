# vote_option_interface.CastVote

> 要約: `Agent` の票をこの選択肢に投じようと試みる。投票グループが投票を開始していて、`Agent` に残り票があれば成功し、なければ失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Attempts to cast a vote for ‘Agent’
# If the voting agent has votes remaining and the voting group has started a vote, the vote will be cast successfully.
# Fails if Agent does not have votes remaining or voting group has not started.
CastVote<public>(Agent:agent)<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 確認済み（v44.00 実機、投票数・HasAgentVoted の変化と、投票のイベント）: `vote_option_device を vote_option_interface で受け、BeginVote の前と後の CastVote[P]・HasAgentVoted・GetVoteCount・GetVoteGroup・GetOptionDescription → EndVote` → `beforeBegin cast=0 count=0 | after has=0 cast=1 has=1 count=1 group=some desc=[] ev=cast`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

castvote_example := class(creative_device):
    @editable
    Option:vote_option_device = vote_option_device{}

    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Check(Option, Agent)

    Check(Choice:vote_option_interface, Agent:agent):void =
        if (Choice.CastVote[Agent]):
            Print("投票した")
        else:
            Print("投票できなかった")
```
