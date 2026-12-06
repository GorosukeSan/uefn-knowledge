# nitro_barrel_spawner_device

> 要約: 破壊されると周囲にニトロを与える環境プロップを作るデバイス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to create an environmental prop that applies Nitro to those around it when it is destroyed.
nitro_barrel_spawner_device<public> := class<concrete><final>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `LaunchedEvent` | `LaunchedEvent<public>:listenable(?agent) = external {}` | Triggers when an `agent` launches the barrel. Sends the launching `agent`.If the launcher is a non-agent, sends `false`. |
| `ExplodedEvent` | `ExplodedEvent<public>:listenable(?agent) = external {}` | Triggers when the barrel explodes after being launched. Sends the launching `agent`.If the launcher is a non-agent, sends `false`. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables and shows the barrel.Enabling the device when it's disabled will spawn a new barrel. |
| [Disable](Disable.md) | Disables and hides the barrel.Disabling the device will remove an existing barrel and reset the respawn delay. |
| [IsEnabled](IsEnabled.md) | Succeeds if the barrel is enabled and visible. |
| [SetLaunchForceMultiplier](SetLaunchForceMultiplier.md) | Sets the multiplier applied to the force used when launching.This is clamped between `0.25` and `2.0`. |
| [GetLaunchForceMultiplier](GetLaunchForceMultiplier.md) | Returns the force multiplier to launch the barrel. |
| [AllowRespawn](AllowRespawn.md) | Allows the barrel to respawn after it explodes, waiting *RespawnDelay* seconds. |
| [DisallowRespawn](DisallowRespawn.md) | Prevents the barrel from respawning.The *RespawnDelay* countdown will not start. If the countdown has already started, t |
| [IsRespawnAllowed](IsRespawnAllowed.md) | Succeeds if the barrel has respawn allowed. |
| [SetRespawnDelay](SetRespawnDelay.md) | Sets the delay time to respawn the barrel, clamped between `0.0` and `1000.0` seconds.This will override the delay timer |
| [GetRespawnDelay](GetRespawnDelay.md) | Returns the delay between exploding and respawning (if allowed), in seconds. |
