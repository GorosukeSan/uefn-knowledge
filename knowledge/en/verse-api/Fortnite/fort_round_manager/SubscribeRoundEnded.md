# fort_round_manager.SubscribeRoundEnded

> Summary: Subscribed callbacks will be invoked when a Fortnite round ends
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Subscribed callbacks will be invoked when a Fortnite round ends
SubscribeRoundEnded<public>(Callback:type {_():void}):cancelable
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `During a round, SubscribeRoundEnded / SubscribeRoundStarted → 0.2 seconds → Cancel (number of calls)` → `ended=0 startedDuringRound=1`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# ラウンドの終了でコールバックを呼ぶ。返る cancelable で購読をやめられる。
subscriberoundended_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        if (Entity := GetSimulationEntity[], RoundManager := Entity.GetFortRoundManager[]):
            Subscription := RoundManager.SubscribeRoundEnded(OnRound)
            Sleep(60.0)
            Subscription.Cancel()

    OnRound():void =
        Print("ラウンド終了")
```
