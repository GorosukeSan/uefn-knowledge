# guard_actions_component.Attack

> 要約: 検知済みの`Target`を攻撃する。完了まで待機する（`<suspends>`）。結果は`result(void, ai_action_error_type)`で返る。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
# Attack the target. The target must have been detected.
Attack<native><public>(Target:entity)<suspends>:result(void, ai_action_error_type)
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）

## 注意点
- 対象は事前に検知されている必要がある。
