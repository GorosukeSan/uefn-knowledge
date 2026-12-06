# navigatable.NavigateTo

> 要約: 指定した`Target`へ向かって移動する。完了まで待機し（`<suspends>`）、`navigation_result`を返す。`?MovementType`・`?ReachRadius`・`?AllowPartialPath`で挙動を指定できる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@deprecated {Message := "Use `npc_actions_component.NavigateTo` instead."}
# Navigate toward the specified target
NavigateTo<public>(Target:navigation_target, ?MovementType:movement_type = external {}, ?ReachRadius:float = external {}, ?AllowPartialPath:logic = external {})<suspends>:navigation_result
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- `@deprecated {Message := "Use `npc_actions_component.NavigateTo` instead."}`: 非推奨

## 注意点
- 非推奨：`npc_actions_component.NavigateTo`を使う。
