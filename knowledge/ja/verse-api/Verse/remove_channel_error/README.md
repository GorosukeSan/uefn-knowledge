# remove_channel_error

> 要約: `RemoveChatChannel` でチャンネルを削除できなかったときに返されるエラー。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Chat`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Error returned when a channel cannot be removed via the `RemoveChatChannel` function.
remove_channel_error<public> := class<computes>:
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## 仕様
- 実機では登録済みの `voice_channel` / `text_channel` の `RemoveChatChannel` は `remove=ok`。
