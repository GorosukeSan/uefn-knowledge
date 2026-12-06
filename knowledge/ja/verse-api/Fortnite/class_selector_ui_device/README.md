# class_selector_ui_device

> 要約: クラスセレクター UI から、プレイヤーが自分のクラスを選べるようにするデバイス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to allow players to select their *Class* from a *Class Selector UI*.
class_selector_ui_device<public> := class<concrete><final>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ClassSelectedEvent` | `ClassSelectedEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` selects a class. Sends the `agent` that selected a class. |
| `ClassChangedEvent` | `ClassChangedEvent<public>:listenable(tuple(agent, int)) = external {}` | Signaled when an `agent` changes a class. Sends the `agent` that selected a class and the `int` class that the player has changed to. |
| `UIClosedEvent` | `UIClosedEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` closes the UI. Sends the `agent` that closed the UI. |
| `UIOpenedEvent` | `UIOpenedEvent<public>:listenable(agent) = external {}` | Signaled when the UI is opened. Sends the `agent` that is responsible for opening the UI. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Show](Show.md) | Show the *Class Selector UI* to `Agent`. |
