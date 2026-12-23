# vote_group_device.EndVote

> 要約: これ以上の投票を受け付けず、得票数に基づいて勝者を決める。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Prevents any more votes from being cast and picks a winner based on vote count.
EndVote<final><public>():void = external {}
```

## 性質（宣言から）
- `<final>`: 派生で上書きできない
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- v44.00: `グループの値 → BeginVote → 選択肢の GetVoteGroup・CastVote(P)・HasAgentVoted・GetVoteCount・2 回目の CastVote → EndVote、イベントの並び` → `max=1 time=0.000000 options=1 q=[] optionGroup=some desc=[] | before voted=0 count=0 castBeforeBegin=0 | cast=1 voted=1 count=1 | castAgain=0 count=1 | ev=begin,cast,win,end`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

endvote_example := class(creative_device):
    @editable
    Device:vote_group_device = vote_group_device{}

    OnBegin<override>()<suspends>:void =
        Device.EndVote()
```
