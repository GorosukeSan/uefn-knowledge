# fort_round_manager.SubscribeRoundEnded

> 要約: Fortniteのラウンド終了時に呼ばれるコールバックを登録する。登録解除用の`cancelable`を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Subscribed callbacks will be invoked when a Fortnite round ends
SubscribeRoundEnded<public>(Callback:type {_():void}):cancelable
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ラウンド中に SubscribeRoundEnded / SubscribeRoundStarted → 0.2 秒 → Cancel（呼ばれた回数）` → `ended=0 startedDuringRound=1`
