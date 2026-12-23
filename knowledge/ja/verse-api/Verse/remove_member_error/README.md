# remove_member_error

> 要約: `agent_group.RemoveMember` が返すエラーすべての基底クラス。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/AgentGroup`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Base class for all errors returned from agent_group.RemoveMember.
remove_member_error<native><public> := class<computes>:
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## 仕様
- 実機でも、AddMember 後の RemoveMember を 2 回呼んで 2 回とも成功（`first=ok second=ok size=0`）。
