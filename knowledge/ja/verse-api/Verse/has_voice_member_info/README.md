# has_voice_member_info

> 要約: `voice_channel` の権限などを指定するインターフェース（`member_info_interface` を継承）。配信可否 `CanBroadcast` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Chat`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Used to specify permissions and other settings for a voice_channel.
has_voice_member_info<native><public> := interface(member_info_interface):
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CanBroadcast` | `var CanBroadcast<public>:logic = external {}` | Determines if the participant can send voice messages to the channel. If false, the participant can still hear those who are broadcasting and see users in the s |
