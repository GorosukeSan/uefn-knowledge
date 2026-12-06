# basic_interactable_component

> 要約: 機能を組み合わせて使えるインタラクタブルコンポーネント（`interactable_component` を継承）。操作中のエージェント `InteractingAgents` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# An interactable component with a composable feature set.
basic_interactable_component<native><public> := class(interactable_component):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `InteractingAgents` | `var<private> InteractingAgents<native><public>:[]agent = external {}` | The agents which are currently interacting with this interactable. |
| `CanInteractMessage` `@editable` | `var CanInteractMessage<public>:message = external {}` | Message shown if CanInteract succeeds. |
| `CannotInteractMessage` `@editable` | `var CannotInteractMessage<public>:message = external {}` | Message shown if CanInteract fails. |
| `Cooldown` `@editable` | `Cooldown<native><public>:?interactable_cooldown = external {}` | Cooldowns begin elapsing on successful interactions. A cooldown which applies for all attempts to interact on this component. |
| `CooldownPerAgent` `@editable` | `CooldownPerAgent<native><public>:?interactable_cooldown_per_agent = external {}` | Cooldowns begin elapsing on successful interactions. A cooldown which applies for future attempts to interact on this component by the agent which succeeded. |
| `SuccessLimit` `@editable` | `SuccessLimit<native><public>:?interactable_success_limit = external {}` | Success limits prevent new interactions once the component has been successfully interacted with a specified number of times. |
| `InteractableDuration` `@editable` | `InteractableDuration<native><public>:?interactable_duration = external {}` | An interaction with a duration does not succeed until the duration has elapsed, and success is not guaranteed as it can be canceled while the duration is active |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Cancel](Cancel.md) | Attempt to cancel an interaction. Fails if the supplied agent is not currently interacting with the component. |
| [Succeed](Succeed.md) | Attempt to succeed at an interaction. Success will also happen automatically after InteractDuration has elapsed after st |
| [GetRemainingCooldownDurationAffectingAgent](GetRemainingCooldownDurationAffectingAgent.md) | Get the remaining cooldown of the interactable for the supplied agent. This returns the duration left in seconds of eith |
| [InteractMessage](InteractMessage.md) |  |
