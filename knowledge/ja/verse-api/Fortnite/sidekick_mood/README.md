# sidekick_mood

> 要約: Sidekick のムード（アニメーションを気分に合わせて変える状態）を表す列挙型。現在対応しているムードの一覧。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Sidekicks have a mood that modifies their animations to suit that mood.
# This is the list of currently supported moods.
sidekick_mood<native><public> := enum<open>:
```

- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）

## 値
```verse
Neutral
Combat
Worried
Bored
```
