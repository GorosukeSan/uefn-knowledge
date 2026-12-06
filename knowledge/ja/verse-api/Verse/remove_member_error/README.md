# remove_member_error

> 要約: `agent_group.RemoveMember` が返すエラーすべての基底クラス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/AgentGroup`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Base class for all errors returned from agent_group.RemoveMember.
remove_member_error<native><public> := class<computes>:
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）
