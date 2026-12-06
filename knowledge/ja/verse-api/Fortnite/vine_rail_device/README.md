# vine_rail_device

> 要約: グラインドレールのツタ版を作るカスタマイズ可能なデバイス。グラインド開始・終了のイベントを持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to create a customizable vine version of the Grind Rails.
vine_rail_device<public> := class<concrete><final>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `StartedGrindingEvent` | `StartedGrindingEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` starts grinding on this `vine_rail_device`. |
| `EndedGrindingEvent` | `EndedGrindingEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` starts grinding on this `vine_rail_device`. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device, letting players grind on the vines. |
| [Disable](Disable.md) | Disables this device, preventing players from grinding on the vines. |
| [Hide](Hide.md) | Hides the track. Players can still grind on the track if it is enabled. |
| [Show](Show.md) | Make this track visible. |
