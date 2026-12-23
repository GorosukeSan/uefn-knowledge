# fort_round_manager.SubscribeRoundStarted

> 要約: 新しいラウンドの開始時にコールバックを呼ぶ。ラウンド進行中に登録した場合は即座に呼ばれ、ラウンド終了で全コールバックが取り消される。`cancelable`を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Game`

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

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ラウンド中に SubscribeRoundEnded / SubscribeRoundStarted → 0.2 秒 → Cancel（呼ばれた回数）` → `ended=0 startedDuringRound=1`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# ラウンドの開始でコールバックを呼ぶ。返る cancelable で購読をやめられる。
subscriberoundstarted_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        if (Entity := GetSimulationEntity[], RoundManager := Entity.GetFortRoundManager[]):
            Subscription := RoundManager.SubscribeRoundStarted(OnRound)
            Sleep(60.0)
            Subscription.Cancel()

    OnRound()<suspends>:void =
        Print("ラウンド開始")
```
