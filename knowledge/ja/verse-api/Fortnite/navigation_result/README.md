# navigation_result

> 要約: [navigatable](../navigatable/README.md)の`NavigateTo`が返す、移動の結果です。非推奨の型です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

## 置き換え方
`npc_actions_component`の`NavigateTo`は、成功と失敗を分けた`result`を返します。着いたかどうかだけなら`GetSuccess[]`で分かり、理由まで見たいときは[navigation_action_error_type](../navigation_action_error_type/README.md)で分けます。

## 動きと注意点
`Unreachable`と`Blocked`は、もう一度呼んでもすぐ同じ結果になることがあります。繰り返す処理では、間に`Sleep`を入れます。

## 宣言
```verse
@deprecated {Message := "Use `navigation_action_success_type` or `navigation_action_error_type` instead."}
# Result of a navigation request
navigation_result<native><public> := enum:
    # The destination has been reached
    Reached
    # The destination has been partially reached (AllowPartialPath was used)
    PartiallyReached
    # Navigation has been interrupted before completion
    Interrupted
    # The navigating agent is blocked
    Blocked
    # The destination cannot be reached
    Unreachable
```

## 値
| 値 | 意味 |
| --- | --- |
| `Reached` | 着いた |
| `PartiallyReached` | 行ける所まで行った。`?AllowPartialPath := true`のときだけ返る |
| `Interrupted` | 途中で止められた |
| `Blocked` | 何かにつかえた |
| `Unreachable` | 目的地まで行ける道が無い |

## 関連
- [navigation_action_success_type](../navigation_action_success_type/README.md)
- [navigation_action_error_type](../navigation_action_error_type/README.md)
