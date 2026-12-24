# player_input（/UnrealEngine.com/ControlInput）

> 要約: 操作を受け取る窓口の、古い方の型です。v44.10では非推奨なので、`/Verse.org/Input`の[player_input](../../Verse/player_input/README.md)を使ってください。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/ControlInput`

## 書き直し方
`GetPlayerInput[]`、`GetInputEvents()`、`AddInputMapping()`、`RemoveInputMapping()`は、新しい方にも同じ名前であります。まず`using { /UnrealEngine.com/ControlInput }`を`using { /Verse.org/Input }`へ直してください。

変わるのは、イベントの名前です。

| 古い名前 | 新しい名前 |
| --- | --- |
| `DetectionBeginEvent` | `BeginDetectEvent` |
| `DetectionOngoingEvent` | `DetectionOngoingEvent`（同じ） |
| `ActivationTriggeredEvent` | `TriggerActivationEvent` |
| `ActivationCanceledEvent` | `CancelActivationEvent` |
| `DetectionEndEvent` | `EndDetectEvent` |

1回押したら1回だけ動かしたい処理なら、書き直すついでに`BeginDetectEvent`へ替えるのがオススメです（[input_events](../../Verse/input_events/README.md)）。

どちらの型でも、`TraversalMapping`を加えてから外すと、組み込みのジャンプまで効かなくなります（v44.00）。古いコードに`RemoveInputMapping(TraversalMapping)`があれば、消してください。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3630}
@deprecated
# Deprecated: use 'player_input' from the '/Verse.org/Input' module instead. This is the main manager class for input-related settings and functions for a player.
(/UnrealEngine.com/ControlInput:)player_input<native><public> := class:
```

関数:

```verse
AddInputMapping<native><public>(InputMapping:input_mapping):void

RemoveInputMapping<native><public>(InputMapping:input_mapping):void

GetInputEvents<native><public>(ActionToBind:input_action(t) where t:type):(/UnrealEngine.com/ControlInput:)input_events(t)
```

## 関連
- [player_input（/Verse.org/Input）](../../Verse/player_input/README.md)
