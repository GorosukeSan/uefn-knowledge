# log

> 要約: 既定のログにメッセージを送るクラス。ログチャンネル `Channel` と既定のログレベル `DefaultLevel` を持つ。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/Diagnostics`

## 宣言
```verse
@predicts_compatible
# log class to send messages to the default log
log<native><public> := class:
    # Channel class name will be added as a prefix used when printing the message e.g. '[log_channel]: #Message
    Channel<native><public>:subtype(log_channel)

    # Sets the default log level of the displayed message. See log_level enum for more info on log levels. Defaults to log_level.Normal.
    DefaultLevel<native><predicts><public>:log_level = external {}

    # Print `Message` using the given log level.
    (/UnrealEngine.com/Temporary/Diagnostics/log:)Print<public>(Message:string, ?Level:log_level = external {})<computes><predicts>:void = external {}

    # Print `Message` diagnostic using the given log level.
    (/UnrealEngine.com/Temporary/Diagnostics/log:)Print<public>(Message:diagnostic, ?Level:log_level = external {})<computes>:void = external {}

    # Prints the current script call stack using the given log level.
    PrintCallStack<native><public>(?Level:log_level = external {})<computes>:void
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Channel` | `Channel<native><public>:subtype(log_channel)` | メッセージを出力するとき、チャンネルのクラス名が接頭辞として付く。例: '[log_channel]: #Message |
| `DefaultLevel` | `DefaultLevel<native><predicts><public>:log_level = external {}` | 表示するメッセージのデフォルトのログレベルを設定する。ログレベルの詳細は log_level の enum を参照。デフォルトは log_level.Normal。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Print](Print.md) | ログに出す（log_channel ごと、レベル付き）。 |
| [PrintCallStack](PrintCallStack.md) | 指定したログレベルで、現在のスクリプトのコールスタックを出力する。 |
