# agent_group.RemoveMember

> 要約: グループから agent を外す。いなくても result は成功する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/AgentGroup`

## 宣言
```verse
# Attempt to remove the given agent from this agent group. This function returns a result that will either succeed or return an error.
RemoveMember<public>(Agent:agent)<transacts>:result(void, remove_member_error) = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `AddMember 後に RemoveMember を 2 回` → `first=ok second=ok size=0`

## 例
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

score_info := class(member_info_interface):
    var Score:int = 0

# いなくても成功するので、結果は見なくてよい
Leave(G:agent_group(score_info), A:agent):void =
    G.RemoveMember(A)
```
