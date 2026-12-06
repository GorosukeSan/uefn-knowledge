# player_movement_settings_device

> 要約: 移動モードごとに、プレイヤーキャラクターの移動設定を更新するデバイス。`enableable` を実装する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to update the player character's movement settings on different movement mode.
player_movement_settings_device<public> := class<concrete><final>(creative_device_base, enableable):
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device, allowing its properties to affect the registered player characters' movement. |
| [Disable](Disable.md) | Disables this device, revoking its change to the registered player characters. Disabling this does not clear the list of |
| [IsEnabled](IsEnabled.md) | Succeeds if the object is enabled, fails if it's disabled. |
| [AddTo](AddTo.md) | Adds the movement settings to the provided agent, activating if it is in the highest priority. * The highest priority de |
| [AddToAll](AddToAll.md) | Adds the movement settings to all the agents in the scene, activating if it is in the highest priority. * The highest pr |
| [RemoveFrom](RemoveFrom.md) | Removes the movement settings from the provided agent. Fails if the provided agent doesn't have the movement settings ap |
| [RemoveFromAll](RemoveFromAll.md) | Removes the movement settings from all the active agents. |
| [GetPriority](GetPriority.md) | Returns the priority of the device, the active device in the highest priority will be applied to the provided agents. |
| [GetRegisteredAgents](GetRegisteredAgents.md) | Returns the player agents registered to this device. |
