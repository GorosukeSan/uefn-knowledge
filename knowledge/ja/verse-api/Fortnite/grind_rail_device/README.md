# grind_rail_device

> 要約: カスタマイズ可能なグラインドレールを作るデバイス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to create customizable Grind Rails.
grind_rail_device<public> := class<concrete><final>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `StartedGrindingEvent` | `StartedGrindingEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` starts grinding on this `grind_rail_device`. |
| `EndedGrindingEvent` | `EndedGrindingEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` starts grinding on this `grind_rail_device`. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device, letting players grind on the rail. |
| [Disable](Disable.md) | Disables this device, preventing players from grinding on the rail. |
| [SetRailColor](SetRailColor.md) | Sets the color of the Grind Rail. |
| [Hide](Hide.md) | Hides the track. Players can still grind on the track if it is enabled. |
| [Show](Show.md) | Make this track visible. |
