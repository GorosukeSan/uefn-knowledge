# bank_vault_device

> 要約: 手順を始めると弱点が順に出て、全部壊すと開く金庫の扉。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# A vault door that requires a start of a sequence to damage a number of weakpoints to open.
bank_vault_device<public> := class<concrete><final>(creative_device_base, bank_vault_interface):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `StartSequenceEvent` | `StartSequenceEvent<override>:listenable(?agent) = external {}` | Triggers when the vault sequence is started by a player or event. * Sends the `agent` that triggered this event, if applicable. |
| `OpenEvent` | `OpenEvent<override>:listenable(?agent) = external {}` | Triggers when the vault is opened either by the destruction of its weakpoints or by an event. * Sends the last `agent` that damaged a weakpoint or the `agent` t |
| `ActivateWeakpointEvent` | `ActivateWeakpointEvent<override>:listenable(tuple(?agent, int)) = external {}` | Triggers when a weakpoint is activated. The weakpoint will begin to glow, but does not become vulnerable until a subsequent `WeakpointVulnerableEvent`. * Sends |
| `WeakpointVulnerableEvent` | `WeakpointVulnerableEvent<override>:listenable(tuple(?agent, int)) = external {}` | Triggers when a weakpoint becomes vulnerable. * Sends the `agent` that activated the vault or none if the sequence was triggered by a function, and the `int` in |
| `DestroyWeakpointEvent` | `DestroyWeakpointEvent<override>:listenable(tuple(?agent, int)) = external {}` | Triggers when a weakpoint is destroyed. * Sends the last `agent` that damaged the weakpoint or the `agent` that started the sequence if no external damage was d |
| `RequireThermite` | `var RequireThermite<override>:logic = external {}` | Whether the player needs thermite when interacting with the door to start the vault opening sequence. |
| `WeakpointDamagePerSecond` | `var WeakpointDamagePerSecond<override>:float = external {}` | Damage dealt to the active weakpoint each second. Negative numbers heal the weakpoint. Weakpoints can only be damaged while the vault sequence is active. |
| `WeakpointTakesExternalDamage` | `var WeakpointTakesExternalDamage<override>:logic = external {}` | Whether the weakpoint takes damage from weapons and items while vault sequence is active. |
| `MaxWeakpointHealth` | `var MaxWeakpointHealth<override>:float = external {}` | The max health of this device's weakpoints. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enable the device. |
| [Disable](Disable.md) | Disable the device. Pauses vault sequence. |
| [IsEnabled](IsEnabled.md) | Succeeds if the device is enabled, fails if it's disabled. |
| [ForceOpen](ForceOpen.md) | Destroys the remaining weakpoints and opens the vault door. Requires the device to be enabled. |
| [StartSequence](StartSequence.md) | Begin the sequence of events to open the vault door without thermite, or unpauses the sequence if it was paused. Require |
| [PauseSequence](PauseSequence.md) | Disable the weakpoint vulnerability and freeze the progress of each one. Weakpoints can only be damaged while the vault |
| [Reset](Reset.md) | Restores vault to default state, deactivates the device, and heals all weakpoints to max health. Requires the device to |
| [IsSequenceActive](IsSequenceActive.md) | Whether the vault sequence is currently active and not paused. |
| [DestroyActiveWeakpoint](DestroyActiveWeakpoint.md) | Destroy the active weakpoint. Requires the device to be enabled. Must have active weakpoint. |
| [RestoreActiveWeakpoint](RestoreActiveWeakpoint.md) | Restores the active weakpoint to full health. Requires the device to be enabled. Must have active weakpoint. |
| [GetActiveWeakpointIndex](GetActiveWeakpointIndex.md) | Gets the active weakpoint's index starting at `0`, regardless of device's enabled state. Returns false if there is no ac |
| [GetWeakpointCount](GetWeakpointCount.md) | Gets the total number of weakpoints. |
| [GetActiveWeakpointHealth](GetActiveWeakpointHealth.md) | Get active weakpoint's health. If there is no active weakpoint, returns false. |
| [SetActiveWeakpointHealth](SetActiveWeakpointHealth.md) | Set active weakpoint's health. Setting it to `0.0` will destroy the weakpoint. Clamps to maximum of WeakpointMaxHealth. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `置いたままの状態と設定値` → `enabled=true weakpoints=5 sequence=false thermite=true dps=25.000000 maxWeakHealth=750.000000`
