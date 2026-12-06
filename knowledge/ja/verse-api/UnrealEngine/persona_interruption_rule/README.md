# persona_interruption_rule

> 要約: 処理中のペルソナにプロンプトを送ろうとしたときの扱いを定義する列挙型（`enum<open>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Conversations`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Defines the way the persona will handle attempts to prompt it while it is processing.
persona_interruption_rule<native><public> := enum<open>:
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## 値
```verse
IgnoreUntilFinished  # Cannot be interrupted, will ignore any input until the finished.
InterruptOnPromptStart  # Will be interrupted immediately when spoken to.
InterruptOnResponseStart  # Will interrupt when the response for the interrupting prompt is ready.
```
