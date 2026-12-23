# fort_round_manager.SubscribeRoundStarted

> Summary: Subscribed callbacks will be invoked in two scenarios: - When a new Fortnite round starts - If a round is ongoing, your callback will be invoked immediately Upon the round ending, all callbacks will be canceled
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Subscribed callbacks will be invoked in two scenarios:
# - When a new Fortnite round starts
# - If a round is ongoing, your callback will be invoked immediately
# Upon the round ending, all callbacks will be canceled
SubscribeRoundStarted<public>(Callback:type {_()<suspends>:void}):cancelable
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `During a round, SubscribeRoundEnded / SubscribeRoundStarted → 0.2 seconds → Cancel (number of calls)` → `ended=0 startedDuringRound=1`

## Example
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
