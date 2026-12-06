# input_events

> 要約: 入力イベントをまとめたコンテナ（パラメトリッククラス）。旧モジュールのもので、代わりに `/Verse.org/Input` の `input_events` を使う。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/ControlInput`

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

- `@available {MinUploadedAtFNVersion := 3630}`（v36.30 以降にアップロードしたプロジェクトで使える）
- `@deprecated`: 非推奨

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ActivationTriggeredEvent` | `ActivationTriggeredEvent<native><public>:listenable(tuple(player, t)) = external {}` | This input has met all required conditions and has successfully fired. Most of the time, you should bind to this event. Tuple payload: 0: the player generating |
| `ActivationCanceledEvent` | `ActivationCanceledEvent<native><public>:listenable(tuple(player, t, float)) = external {}` | This input has been canceled before activation. For example, if the key is released before a “Press and Hold” time threshold. Tuple payload: 0: the player gener |
| `DetectionBeginEvent` | `DetectionBeginEvent<native><public>:listenable(tuple(player, t)) = external {}` | Detection has started for this input e.g. a required key is now held down. Note: ActivationTriggeredEvent may also occur this frame, but this event will always |
| `DetectionOngoingEvent` | `DetectionOngoingEvent<native><public>:listenable(tuple(player, t, float)) = external {}` | Detection for this input is still being processed. For example, a time threshold may not be met. Tuple payload: 0: the player generating this event 1: the value |
| `DetectionEndEvent` | `DetectionEndEvent<native><public>:listenable(tuple(player, float)) = external {}` | Detection has finished e.g. no required keys are now down. Will always fire as a pair with DetectionBegin. Tuple payload: 0: the player generating this event 1: |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [ControlInput_input_events_Variance](ControlInput_input_events_Variance.md) |  |

## 注意点
- 非推奨: `/Verse.org/Input` の `input_events` を使う。
