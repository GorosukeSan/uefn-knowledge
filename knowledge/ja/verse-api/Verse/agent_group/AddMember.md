# agent_group.AddMember

> 要約: グループに agent を加える。既にいれば、その agent の member info を置き換える（result は成功）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/AgentGroup`

## 宣言
```verse
# Adds `Agent` to this agent group with `MemberInfo`, and signals `AddMemberEvent`. If `Agent` is already a member, replaces its member info with `MemberInfo` and signals `MemberInfoChangeEvent`. Returns `void` if the add or replacement is successful, or an error if it fails.
AddMember<public>(Agent:agent, MemberInfo:member_info)<transacts>:result(void, add_member_error) = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `同じプレイヤーを 2 回 AddMember → 結果・人数・情報` → `first=ok second=ok size=1 score=4`

## 仕様
- 同じプレイヤーを 2 回 AddMember しても 2 回とも成功し、人数 1・後の info が残る（`first=ok second=ok size=1 score=4`）。冒頭の要約の「既にいれば失敗」は実際の動きと違う。

## 例
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

score_info := class(member_info_interface):
    var Score:int = 0

AddScored(G:agent_group(score_info), A:agent, Start:int):logic =
    Result := G.AddMember(A, score_info{Score := Start})
    if (Result.GetError[]):
        return false
    true
```
