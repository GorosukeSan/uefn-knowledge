# remove_member_error

> 要約: `agent_group`からメンバーを外せなかったときに、`RemoveMember`が返すエラーです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/AgentGroup`

[agent_group](../agent_group/README.md)の`RemoveMember`の戻り値を`GetError[]`で調べると出てきます。中身は空で、理由は分かりません。

「メンバーではない人を外そうとした」ことを知るためには使えません。v44.00で同じ人に`RemoveMember`を2回呼んだところ、2回とも成功しました。片付けでは、メンバーかどうかを調べずに呼んで大丈夫です。

外す前にメンバーだったかを知りたいときは、呼ぶ前に`Members.GetMemberMap()[Agent]`で調べます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Base class for all errors returned from agent_group.RemoveMember.
remove_member_error<native><public> := class<computes>:
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## 関連
- [agent_group](../agent_group/README.md)
