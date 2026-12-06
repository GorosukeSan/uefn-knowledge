# player_input

> 要約: プレイヤーごとの入力マネージャー。`GetPlayerInput` で取得し、好みの入力方法 `PreferredInputMethod` や使える入力デバイス `AvailableInputDevices` を扱える。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Input`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# The per-player input manager. Get one for a player with 'GetPlayerInput', then use it to:   * Turn input mappings on or off for that player with 'AddInputMapping' / 'RemoveInputMapping'.   * Get the 'input_events' object for an 'input_action' with 'GetInputEvents', and subscribe to its events to react to that input. An input_action only generates events for a player while at least one input_mapping that references it is active on that player.
player_input<native><public> := class:
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `PreferredInputMethod` | `var<internal> PreferredInputMethod<native><public>:input_method = external {}` | The player's current preferred input method, updated when the player switches between keyboard/mouse, gamepad, or touch. |
| `AvailableInputDevices` | `var<internal> AvailableInputDevices<native><public>:available_input_devices = external {}` | The set of input devices currently available to the player, updated at runtime as devices connect or disconnect. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AddInputMapping](AddInputMapping.md) | Adds the given input_mapping to the player, enabling the input_actions within it to be processed and execute events. |
| [RemoveInputMapping](RemoveInputMapping.md) | Removes the given input_mapping from the player, which will disable the input_actions within it from being processed and |
| [GetInputEvents](GetInputEvents.md) | Returns the input_events for this action. Subscribe during server setup; a handler marked <predicts> can also run on cli |
| [Subscribe](Subscribe.md) | Subscribes E to receive input_event scene events for this player's input actions. Delivery is in descending Priority ord |
| [AddMapping](AddMapping.md) | Enables InputMapping and the input_actions within it for evaluation. Each call is one hold on the mapping; it stays enab |
