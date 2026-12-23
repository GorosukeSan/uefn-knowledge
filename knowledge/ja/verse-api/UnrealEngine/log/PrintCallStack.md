# log.PrintCallStack

> 要約: Prints the current script call stack using the given log level.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/Diagnostics`

## 宣言
```verse
# Prints the current script call stack using the given log level.
PrintCallStack<native><public>(?Level:log_level = external {})<computes>:void
```

## 性質（宣言から）
- `<computes>`: 純粋な計算

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `log{Channel := ...}.PrintCallStack()` → Verse の出力に「Truncated callstack follows:」で始まる 1 項目（中は `LogVerse:` の行が並ぶ）が、そのログチャンネル名・Normal で出た。

## 例
```verse
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/Simulation }

my_channel := class(log_channel){}

Run():void =
    Logger := log{Channel := my_channel}
    # 呼び出し元の流れをログに出す
    Logger.PrintCallStack(?Level := log_level.Verbose)
```
