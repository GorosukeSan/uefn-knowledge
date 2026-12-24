# input_events

> 要約: 1つの操作の入力イベントをまとめた、古いほうの型です。非推奨なので、`/Verse.org/Input`の[input_events](../../Verse/input_events/README.md)を使います。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/ControlInput`

## 置き換え方
役割は同じで、名前だけが変わっています。

| 古い名前 | 新しい名前 | 届くとき |
| --- | --- | --- |
| `DetectionBeginEvent` | `BeginDetectEvent` | 押し始めた |
| `DetectionOngoingEvent` | `DetectionOngoingEvent` | 成立を待っている |
| `ActivationTriggeredEvent` | `TriggerActivationEvent` | 操作が成立した |
| `ActivationCanceledEvent` | `CancelActivationEvent` | 成立する前にやめた |
| `DetectionEndEvent` | `EndDetectEvent` | 離した |

## 動きと注意点
押した回数を数えるなら`BeginDetectEvent`を使います。`TriggerActivationEvent`は、1回押しただけで2回届くことがあります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3630}
@deprecated
# Deprecated: use 'input_events' from the '/Verse.org/Input' module instead. Input_events is a container for user input events which can be subscribed to.
# * Use the 'GetPlayerInput' and 'GetInputEvents' functions to retrieve an input_events object for a given player.
# * Low-level notifications of current user input: DetectionBeginEvent, DetectionOngoingEvent, and DetectionEndEvent.
# * High-level notifications of triggered events: ActivationTriggeredEvent and ActivationCanceledEvent.
# 
# /—----------<-------\
# DetectionBeginEvent -> DetectionOngoingEvent -> ActivationTriggeredEvent -> DetectionEndEvent
# /\                         /\                                            /
# \---------------------> ActivationCanceledEvent ----------------------/
(/UnrealEngine.com/ControlInput:)input_events<native><public>(t:type) := class:
```

## 関連
- [input_events](../../Verse/input_events/README.md)
- [player_input](../../Verse/player_input/README.md)
- [ControlInput](../ControlInput/README.md)
