# fort_round_manager.SubscribeRoundStarted

> 要約: 新しいラウンドの開始時にコールバックを呼ぶ。ラウンド進行中に登録した場合は即座に呼ばれ、ラウンド終了で全コールバックが取り消される。`cancelable`を返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Game`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Subscribed callbacks will be invoked in two scenarios:
# - When a new Fortnite round starts
# - If a round is ongoing, your callback will be invoked immediately
# Upon the round ending, all callbacks will be canceled
SubscribeRoundStarted<public>(Callback:type {_()<suspends>:void}):cancelable
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
