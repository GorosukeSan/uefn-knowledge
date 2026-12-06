# log

> 要約: 既定のログにメッセージを送るクラス。ログチャンネル `Channel` と既定のログレベル `DefaultLevel` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/Diagnostics`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@predicts_compatible
# log class to send messages to the default log
log<native><public> := class:
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Channel` | `Channel<native><public>:subtype(log_channel)` | Channel class name will be added as a prefix used when printing the message e.g. '[log_channel]: #Message |
| `DefaultLevel` | `DefaultLevel<native><public>:log_level = external {}` | Sets the default log level of the displayed message. See log_level enum for more info on log levels. Defaults to log_level.Normal. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Print](Print.md) | Print `Message` using the given log level. |
| [PrintCallStack](PrintCallStack.md) | Prints the current script call stack using the given log level. |
