# navigation_result

> 要約: ナビゲーション要求の結果を表す列挙型。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@deprecated {Message := "Use `navigation_action_success_type` or `navigation_action_error_type` instead."}
# Result of a navigation request
navigation_result<native><public> := enum:
```

- `@deprecated {Message := "Use `navigation_action_success_type` or `navigation_action_error_type` instead."}`: 非推奨

## 値
```verse
Reached  # The destination has been reached
PartiallyReached  # The destination has been partially reached (AllowPartialPath was used)
Interrupted  # Navigation has been interrupted before completion
Blocked  # The navigating agent is blocked
Unreachable  # The destination cannot be reached
```

## 注意点
- 非推奨: `navigation_action_success_type` または `navigation_action_error_type` を使う。
