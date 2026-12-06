# log_channel

> 要約: ログチャンネルを定義するための基底クラス（抽象）。ログへの出力時にチャンネルを指定する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/Diagnostics`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# log_channel is the base class used to define log channels. When printing a message to a log, the log channel class name will be prefixed to the output message.
log_channel<native><public> := class<abstract>:
```
