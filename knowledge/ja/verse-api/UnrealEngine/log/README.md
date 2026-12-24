# log
> 要約: チャンネル名と重要度を付けてログを出すためのクラスです。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/Diagnostics`

## 使いどころ
その場で値を見たいだけなら`Print`で足ります。仕組みが増えて、どの処理が出したログなのかわからなくなってきたら、こちらに替えます。チャンネル名が付くので、出力をその名前で絞り込めます。

警告とふつうの記録を分けたいときにも使います。重要度は[log_level](../log_level/README.md)で決めます。

## 使い方
`log_channel`の派生クラスを1つ作り、それを`Channel`に渡します。クラスの名前がそのままチャンネルの名前になります。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Temporary/Diagnostics }

shop_log := class(log_channel){}

shop_service := class:
    Logger:log = log{Channel := shop_log}

    Buy(Price:int, Gold:int):void =
        if (Gold >= Price):
            Logger.Print("Bought for {Price}")
        else:
            Logger.Print("Not enough gold: {Gold} / {Price}", ?Level := log_level.Warning)
```

`Channel`に渡すのは値ではなく型なので、`{}`は付けません。

## 動きと注意点
出力される場所は`Print()`と同じです。チャンネル名は`モジュール名-クラス名`の形になり、`log_level.Warning`を付けた行は警告として扱われます（v43.12）。

`?Level`を省くと、`DefaultLevel`の重要度になります。こちらの初期値は`Normal`です。

`log`の関数は`<computes>`なので、`Print()`を呼べる場所ならどこでも使えます。`PrintCallStack`は、いまの場所までにどの関数を通ってきたかを出します。同じ関数がいろいろな所から呼ばれていて、どれが原因かわからないときに役立ちます。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Channel` | `subtype(log_channel)` | ログに付ける名前になる`log_channel`の型。必ず渡す。 |
| `DefaultLevel` | `log_level` | `?Level`を省いたときの重要度。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Print` | 文字列か`diagnostic`をログに出す。 |
| `PrintCallStack` | いまの呼び出し履歴をログに出す。 |

## 関連
- [log_level](../log_level/README.md)
- [遊んで確かめる・ログを見る](../../../uefn/04_Gameplay_Platform/PlaytestVerificationAndLogging.md)
