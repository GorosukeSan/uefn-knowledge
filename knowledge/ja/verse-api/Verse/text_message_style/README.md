# text_message_style

> 要約: テキストチャットの見た目（TextColor と ContextMessage）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Chat`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4240}
# Defines text message styling for text messages in a `text_channel`.
# Only affects new messages.
text_message_style<native><public> := class<concrete>:
    # The text color of messages sent to the chat feed.
    TextColor<native><public>:color = external {}

    # A message printed after a user's name in the chat feed.
    # This message is always wrapped in square brackets "[]".
    # If false, no extra message is added to the message.
    # For example, in the message "Jonesy [Tilted Towers]: gg", the text "Tilted Towers" would be the message provided here.
    ContextMessage<native><public>:?message = external {}
```

- `@available {MinUploadedAtFNVersion := 4240}`（v42.40 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `TextColor` | `TextColor<native><public>:color = external {}` | The text color of messages sent to the chat feed. |
| `ContextMessage` | `ContextMessage<native><public>:?message = external {}` | A message printed after a user's name in the chat feed. This message is always wrapped in square brackets "[]". If false, no extra message is added to the messa |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `text_message_style{} の既定値` → `textColor=(R=0.651417,G=0.651358,B=0.651358) context=none`
