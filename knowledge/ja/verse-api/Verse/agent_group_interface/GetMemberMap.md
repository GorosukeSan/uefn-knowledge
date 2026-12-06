# agent_group_interface.GetMemberMap

> 要約: このエージェントグループのメンバーを、メンバー情報つきの `[agent]member_info` マップで返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/AgentGroup`

## 宣言
```verse
# Get the members of this agent group with their member info
GetMemberMap<native_callable><public>()<reads>:[agent]member_info
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `agent_group を agent_group_interface 型で持ち、AddMember 後に GetMemberMap（イベント回数も）` → `viaInterface size=1 score=7 afterRemove=0 addEv=1 removeEv=1`
