# agent_group.GetMemberMap

> 要約: このエージェントグループのメンバーを、メンバー情報つきの `[agent]member_info` マップで返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/AgentGroup`

## 宣言
```verse
# Get the members of this agent group with their member info
GetMemberMap<override><native_callable>()<reads>:[agent]member_info = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 基底の関数の上書き
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `空 → AddMember(Score=5) → RemoveMember` → `empty=0 afterAdd=1 score=5 afterRemove=0`

## 例
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

score_info := class(member_info_interface):
    var Score:int = 0

TotalScore(Group:agent_group(score_info))<transacts>:int =
    var Sum:int = 0
    # メンバーごとの情報を読む
    for (Member->Info : Group.GetMemberMap()):
        set Sum += Info.Score
    Sum
```
