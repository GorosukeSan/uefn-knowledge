# vote_group_device.BeginVote

> 要約: このグループの選択肢への投票を受け付け始め、該当する場合はタイマーを開始する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Allows votes to be cast for this group’s options, and starts a timer if applicable.
BeginVote<final><public>():void = external {}
```

## 性質（宣言から）
- `<final>`: 派生で上書きできない
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 確認済み（v44.00 実機、Begin / End のイベントと、BeginVote 前は CastVote が失敗し後は成功することが一致）: `グループの値 → BeginVote → 選択肢の GetVoteGroup・CastVote(P)・HasAgentVoted・GetVoteCount・2 回目の CastVote → EndVote、イベントの並び` → `max=1 time=0.000000 options=1 q=[] optionGroup=some desc=[] | before voted=0 count=0 castBeforeBegin=0 | cast=1 voted=1 count=1 | castAgain=0 count=1 | ev=begin,cast,win,end`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

beginvote_example := class(creative_device):
    @editable
    Device:vote_group_device = vote_group_device{}

    OnBegin<override>()<suspends>:void =
        Device.BeginVote()
```
