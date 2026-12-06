# navigation_action_error_type

> 要約: ナビゲーションアクションが失敗した結果の種類を表す列挙型。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3900}
navigation_action_error_type<native><public> := enum<open>:
```

- `@available {MinUploadedAtFNVersion := 3900}`（v39.00 以降にアップロードしたプロジェクトで使える）

## 値
```verse
Invalid  # The navigation request is invalid.
Interrupted  # Navigation has been interrupted before completion.
Blocked  # The navigating agent is blocked.
Unreachable  # The destination cannot be reached.
```
