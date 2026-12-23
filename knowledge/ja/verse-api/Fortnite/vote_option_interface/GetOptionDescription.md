# vote_option_interface.GetOptionDescription

> 要約: ユーザーが選択肢を選ぶときに表示するテキスト（`message`）を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# The string to display to the user when choosing which option to select.
GetOptionDescription<public>():message
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `vote_option_device を vote_option_interface で受け、BeginVote の前と後の CastVote[P]・HasAgentVoted・GetVoteCount・GetVoteGroup・GetOptionDescription → EndVote` → `beforeBegin cast=0 count=0 | after has=0 cast=1 has=1 count=1 group=some desc=[] ev=cast`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getoptiondescription_example := class(creative_device):
    @editable
    Option:vote_option_device = vote_option_device{}

    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Check(Option, Agent)

    Check(Choice:vote_option_interface, Agent:agent):void =
        Print(Choice.GetOptionDescription())
```
