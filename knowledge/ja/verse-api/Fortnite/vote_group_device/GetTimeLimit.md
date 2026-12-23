# vote_group_device.GetTimeLimit

> 要約: 投票が終了するまでの受付時間（秒）を返す。0 の場合は時間制限では終了しない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# The amount of time this poll is available before ending, in seconds.
# If set to zero, the poll will not be ended by a time limit.
GetTimeLimit<final><public>():float = external {}
```

## 性質（宣言から）
- `<final>`: 派生で上書きできない
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `グループの値 → BeginVote → 選択肢の GetVoteGroup・CastVote(P)・HasAgentVoted・GetVoteCount・2 回目の CastVote → EndVote、イベントの並び` → `max=1 time=0.000000 options=1 q=[] optionGroup=some desc=[] | before voted=0 count=0 castBeforeBegin=0 | cast=1 voted=1 count=1 | castAgain=0 count=1 | ev=begin,cast,win,end`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

gettimelimit_example := class(creative_device):
    @editable
    Device:vote_group_device = vote_group_device{}

    OnBegin<override>()<suspends>:void =
        Print("投票の時間制限 {Device.GetTimeLimit()} 秒（0 は無制限）")
```
