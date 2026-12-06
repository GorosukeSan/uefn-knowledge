# npc_actions_component.NavigateTo

> 要約: 指定した`Target`へ向かって移動する。完了まで待機し（`<suspends>`）、`result(navigation_action_success_type, navigation_action_error_type)`を返す。`?MovementType`・`?ReachRadius`・`?AllowPartialPath`で挙動を指定できる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Navigate toward the specified navigation target.
NavigateTo<native><public>(Target:navigation_target, ?MovementType:movement_type = external {}, ?ReachRadius:float = external {}, ?AllowPartialPath:logic = external {})<suspends>:result(navigation_action_success_type, navigation_action_error_type)
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
