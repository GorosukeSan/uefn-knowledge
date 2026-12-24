# add_channel_error

> 要約: `AddChatChannel`がチャットのチャンネルを登録できなかったときに返すエラーです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Chat`

[text_channel](../text_channel/README.md)か[voice_channel](../voice_channel/README.md)を`Entity.AddChatChannel(Channel)`で登録すると、戻り値の`result`に入ってきます。`GetSuccess[]`が失敗したら登録できていないので、そのチャンネルを使っている変数には入れず、ログに残します。

エラーの中身は空で、理由は書かれていません。考えられる原因は次の2つです。

- メンバーの人数が、登録の時点で上限（テキストは100人、ボイスは80人）を超えている
- 同じチャンネルをすでに登録している

登録は1つのチャンネルにつき1回で足ります。メンバーは、登録した後からでも`agent_group`に足せます。登録から片付けまでのコードは、[text_channelのサンプル](../text_channel/README.md)にあります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Error returned when a channel cannot be added via the `AddChatChannel` function.
add_channel_error<public> := class<computes>:
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## 関連
- [remove_channel_error](../remove_channel_error/README.md)
- [チャットのチャンネル](../../../uefn/04_Gameplay_Platform/ChatChannels.md)
