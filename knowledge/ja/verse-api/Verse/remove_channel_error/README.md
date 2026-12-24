# remove_channel_error

> 要約: `RemoveChatChannel`がチャットのチャンネルの登録を外せなかったときに返すエラーです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Chat`

部屋を閉じるときに呼ぶ`Entity.RemoveChatChannel(Channel)`の、戻り値の`result`に入ってきます。`GetError[]`が成功したら、まだ登録が残っているかもしれないので、ログに出しておきます。エラーの中身は空で、理由は分かりません。

避けるには、`AddChatChannel`が成功したチャンネルだけを変数に残し、片付けではそのチャンネルを外します。登録に失敗したチャンネルや、もう外したチャンネルには呼ばないで済みます。[text_channelのサンプル](../text_channel/README.md)がこの形です。

登録を外しても、`agent_group`のメンバーは残ります。同じ`agent_group`で新しいチャンネルを作ると、前の人がそのまま入るので、先にメンバーを外しておきます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Error returned when a channel cannot be removed via the `RemoveChatChannel` function.
remove_channel_error<public> := class<computes>:
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## 関連
- [add_channel_error](../add_channel_error/README.md)
- [チャットのチャンネル](../../../uefn/04_Gameplay_Platform/ChatChannels.md)
