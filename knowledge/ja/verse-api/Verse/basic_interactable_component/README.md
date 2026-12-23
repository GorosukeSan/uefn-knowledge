# basic_interactable_component

> 要約: 機能を組み合わせて使えるインタラクタブルコンポーネント（`interactable_component` を継承）。操作中のエージェント `InteractingAgents` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# An interactable component with a composable feature set.
basic_interactable_component<native><public> := class(interactable_component):
    # Attempt to cancel an interaction. Fails if the supplied agent is not currently interacting with the component.
    Cancel<native><public>(Agent:agent)<transacts><decides>:void

    # Attempt to succeed at an interaction. Success will also happen automatically after InteractDuration has elapsed after starting an interaction. Fails if the supplied agent is not currently interacting with the component.
    Succeed<native><public>(Agent:agent)<transacts><decides>:void

    # Get the remaining cooldown of the interactable for the supplied agent. This returns the duration left in seconds of either the shared or per agent cooldown, whichever is greater. Returns the same value when called multiple times within a transaction.
    GetRemainingCooldownDurationAffectingAgent<native><public>(Agent:agent):float

    # The agents which are currently interacting with this interactable.
    var<private> InteractingAgents<native><public>:[]agent = external {}

    @available {MinUploadedAtFNVersion := 4020}
    InteractMessage<override>(Agent:agent)<decides><reads>:message = external {}

    @available {MinUploadedAtFNVersion := 4020}
    @editable
    # Message shown if CanInteract succeeds.
    var CanInteractMessage<public>:message = external {}

    @available {MinUploadedAtFNVersion := 4020}
    @editable
    # Message shown if CanInteract fails.
    var CannotInteractMessage<public>:message = external {}

    @editable
    # Cooldowns begin elapsing on successful interactions. A cooldown which applies for all attempts to interact on this component.
    Cooldown<native><public>:?interactable_cooldown = external {}

    @editable
    # Cooldowns begin elapsing on successful interactions. A cooldown which applies for future attempts to interact on this component by the agent which succeeded.
    CooldownPerAgent<native><public>:?interactable_cooldown_per_agent = external {}

    @editable
    # Success limits prevent new interactions once the component has been successfully interacted with a specified number of times.
    SuccessLimit<native><public>:?interactable_success_limit = external {}

    @editable
    # An interaction with a duration does not succeed until the duration has elapsed, and success is not guaranteed as it can be canceled while the duration is active.
    InteractableDuration<native><public>:?interactable_duration = external {}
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

## 仕様
- 4 つの機能は `@editable` の `?` 付きフィールドで足す: `Cooldown`（`?interactable_cooldown`）・`CooldownPerAgent`（`?interactable_cooldown_per_agent`）・`SuccessLimit`（`?interactable_success_limit`）・`InteractableDuration`（`?interactable_duration`）。既定はどれも未設定（UEFN 実機の記録: pickup の既定が `cooldown=none duration=none successLimit=none`）。
- `InteractingAgents`: `var<private> []agent`。読める（`.Length`、`Find[A]`、`for`）が、`set` は V3509（メッセージは `expects a value of type false`）。「今インタラクト中の agent」を持つが、Verse の `Start[]` は長押しを待たず成功まで進むので、実機では 0 のまま（UEFN 実機の記録）。
- `CanInteract` は全体クールダウン・個人クールダウン中に失敗する（UEFN 実機の記録）。クールダウンは「成功したあと」に始まる（digest）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Msg<localizes>:message = "開ける"

# 5 秒の全体クールダウンと、1 人 2 秒のクールダウン付き
MakeDoor(E:entity):basic_interactable_component =
    basic_interactable_component{
        Entity := E,
        CanInteractMessage := Msg,
        Cooldown := option{interactable_cooldown{Duration := 5.0}},
        CooldownPerAgent := option{interactable_cooldown_per_agent{Duration := 2.0}}}
```
