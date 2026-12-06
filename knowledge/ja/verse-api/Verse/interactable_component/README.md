# interactable_component

> 要約: 一般的なインタラクションを扱うコンポーネント（`enableable` を実装）。開始・成功・キャンセルのイベントを持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to handle general interaction.
interactable_component<native><public> := class<final_super>(component, enableable):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `StartedEvent` | `StartedEvent<native><public>:listenable(agent) = external {}` | Event fires when a successful interaction starts. Sends the interacting agent. InteractDuration at or below 0 makes this event identical to InteractSucceededEve |
| `SucceededEvent` | `SucceededEvent<native><public>:listenable(agent) = external {}` | Event fires when an interaction has completed successfully. Sends the formerly interacting agent. InteractDuration at or below 0 makes this event identical to I |
| `CanceledEvent` | `CanceledEvent<native><public>:listenable(agent) = external {}` | Event fires when an interaction has ended before completing successfully. Sends the formerly interacting agent. interactable_component cannot be canceled, this |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enable interaction with the component. |
| [Disable](Disable.md) | Disable interaction with the component. Disabled components do not provide interaction prompts. |
| [IsEnabled](IsEnabled.md) | Succeeds if the component is enabled, fails if it’s disabled. |
| [Start](Start.md) | Attempt to start an interaction. Fails if the agent does not pass the CanInteract function. |
| [SignalStartEvent](SignalStartEvent.md) | Fires the StartedEvent event. |
| [SignalSucceedEvent](SignalSucceedEvent.md) | Fires the SucceededEvent event. |
| [SignalCancelEvent](SignalCancelEvent.md) | Fires the CanceledEvent event. |
| [OnStarted](OnStarted.md) | Called from Start if CanInteract pass successfully to start the interaction. Overriding this function will allow you to |
| [CanInteract](CanInteract.md) | Returns whether the specified agent can interact. |
| [InteractMessage](InteractMessage.md) | Returns an appropriate message to display to players to communicate the current state of the interactable. |
