# input_trigger_device

> 要約: プレイヤーが特定の入力を押す、または離すのを検知するデバイス。入力は *Input* オプションで定義する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to listen for the player activating or releasing certain inputs.
# The input is defined by the *Input* option.
# Players can configure the key for the input in the Creative Input Actions section of the Keyboard Settings.
input_trigger_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    # An Input Trigger will listen for inputs from players that meet the device requirements.
    Enable<public>():void = external {}

    # Disables this device.
    # A disabled Input Trigger will not listen for inputs
    # and will never show on the HUD.
    Disable<public>():void = external {}

    # Signaled when the tracked input is pressed by an `agent`.
    # Sends the `agent` that pressed the input.
    PressedEvent<public>:listenable(agent) = external {}

    # Signaled when the tracked input is released by an `agent`.
    # Sends the `agent` that released the input.
    # Sends the `float` duration that the input was held.
    ReleasedEvent<public>:listenable(tuple(agent, float)) = external {}

    # Adds `Agent` to the registered player list.
    # *Registered Player Behavior* determines whether registered players meet the device requirements.
    Register<public>(Agent:agent):void = external {}

    # Removes `Agent` from the registered player list.
    # *Registered Player Behavior* determines whether registered players meet the device requirements.
    Unregister<public>(Agent:agent):void = external {}

    # Clears the list of registered players.
    # *Registered Player Behavior* determines whether registered players meet the device requirements.
    UnregisterAll<public>():void = external {}

    # Succeeds if `Agent` is currently holding the input.
    IsHeld<public>(Agent:agent)<transacts><decides>:void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `PressedEvent` | `PressedEvent<public>:listenable(agent) = external {}` | Signaled when the tracked input is pressed by an `agent`. Sends the `agent` that pressed the input. |
| `ReleasedEvent` | `ReleasedEvent<public>:listenable(tuple(agent, float)) = external {}` | Signaled when the tracked input is released by an `agent`. Sends the `agent` that released the input. Sends the `float` duration that the input was held. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. An Input Trigger will listen for inputs from players that meet the device requirements. |
| [Disable](Disable.md) | Disables this device. A disabled Input Trigger will not listen for inputs and will never show on the HUD. |
| [Register](Register.md) | Adds `Agent` to the registered player list. *Registered Player Behavior* determines whether registered players meet the |
| [Unregister](Unregister.md) | Removes `Agent` from the registered player list. *Registered Player Behavior* determines whether registered players meet |
| [UnregisterAll](UnregisterAll.md) | Clears the list of registered players. *Registered Player Behavior* determines whether registered players meet the devic |
| [IsHeld](IsHeld.md) | Succeeds if `Agent` is currently holding the input. |

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: ApplyInput で E を押すと PressedEvent が届いた（1 回）。受け手の中で読んだ IsHeld は失敗だった。
