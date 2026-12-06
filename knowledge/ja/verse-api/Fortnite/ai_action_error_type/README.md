# ai_action_error_type

> 要約: AI アクションが失敗した結果の種類を表す列挙型（`enum<open>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3900}
# Result of a failed AI action
ai_action_error_type<native><public> := enum<open>:
```

- `@available {MinUploadedAtFNVersion := 3900}`（v39.00 以降にアップロードしたプロジェクトで使える）

## 値
```verse
Failure  # The action has failed during its execution.
Canceled  # The action has been canceled before completion.
Disallowed  # The action was not allowed to start.
```
