# navigation_action_error_type

> 要約: ナビゲーションアクションが失敗した結果の種類を表す列挙型。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3900}
navigation_action_error_type<native><public> := enum<open>:
    # The navigation request is invalid.
    Invalid
    # Navigation has been interrupted before completion.
    Interrupted
    # The navigating agent is blocked.
    Blocked
    # The destination cannot be reached.
    Unreachable
```

- `@available {MinUploadedAtFNVersion := 3900}`（v39.00 以降にアップロードしたプロジェクトで使える）
