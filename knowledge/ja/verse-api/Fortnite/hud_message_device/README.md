# hud_message_device

> 要約: 1人以上の `agent` にカスタムの HUD メッセージを表示するデバイス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to show custom HUD messages to one or more `agent`s.
hud_message_device<public> := class<concrete><final>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ShowMessageEvent` | `ShowMessageEvent<public>:listenable(agent) = external {}` | Called when a *Message* has been Shown on-screen. Returns an `Agent` if it was Shown on a specified `Agent`'s screen. |
| `HideMessageEvent` | `HideMessageEvent<public>:listenable(agent) = external {}` | Called when a *Message* has been Hidden on-screen. Returns an `Agent` if it was Hidden from a specified `Agent`'s screen. |
| `ClearAllMessagesEvent` | `ClearAllMessagesEvent<public>:listenable(agent) = external {}` | Called when all queued *Messages* from all players that are affected by this HUD Message Device have been cleared. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Show](Show.md) | Shows the currently set HUD *Message* on `Agent`s screen. Will replace any previously active message. Use this when the |
| [Hide](Hide.md) | Hides the HUD message. |
| [SetDisplayTime](SetDisplayTime.md) | Sets the time (in seconds) the HUD message will be displayed. `0.0` will display the HUD message persistently. |
| [GetDisplayTime](GetDisplayTime.md) | Returns the time (in seconds) for which the HUD message will be displayed. `0.0` means the message is displayed persiste |
| [SetText](SetText.md) | Sets the *Message* to be displayed when the HUD message is activated. `Text` is clamped to 150 characters. |
| [ClearAllMessages](ClearAllMessages.md) | Clears all queued *Messages* from all players that are affected by this HUD Message Device. |
