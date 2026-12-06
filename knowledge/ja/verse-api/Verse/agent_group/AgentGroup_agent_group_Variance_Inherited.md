# agent_group.AgentGroup_agent_group_Variance_Inherited

> 要約: 型の変性（variance）を扱うためにコンパイラが内部的に使う関数。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/AgentGroup`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4210}
(/Verse.org/AgentGroup/agent_group:)AgentGroup_agent_group_Variance_Inherited<private>():tuple(member_info, member_info, member_info, member_info) = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 4210}`（v42.10 以降にアップロードしたプロジェクトで使える）

## 注意点
- `<private>` のためユーザーコードからは呼べない。
