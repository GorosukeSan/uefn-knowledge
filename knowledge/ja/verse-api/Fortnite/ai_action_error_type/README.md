# ai_action_error_type

> 要約: AI アクションが失敗した結果の種類を表す列挙型（`enum<open>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3900}
# Result of a failed AI action
ai_action_error_type<native><public> := enum<open>:
    # The action has failed during its execution.
    Failure
    # The action has been canceled before completion.
    Canceled
    # The action was not allowed to start.
    Disallowed
```

- `@available {MinUploadedAtFNVersion := 3900}`（v39.00 以降にアップロードしたプロジェクトで使える）
