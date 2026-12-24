# class_selector_ui_device

> 要約: クラスセレクター UI から、プレイヤーが自分のクラスを選べるようにするデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to allow players to select their *Class* from a *Class Selector UI*.
class_selector_ui_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` selects a class.
    # Sends the `agent` that selected a class.
    ClassSelectedEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` changes a class.
    # Sends the `agent` that selected a class and the `int` class that the player has changed to.
    ClassChangedEvent<public>:listenable(tuple(agent, int)) = external {}

    # Signaled when an `agent` closes the UI.
    # Sends the `agent` that closed the UI.
    UIClosedEvent<public>:listenable(agent) = external {}

    # Signaled when the UI is opened.
    # Sends the `agent` that is responsible for opening the UI.
    UIOpenedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Show the *Class Selector UI* to `Agent`.
    Show<public>(Agent:agent):void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ClassSelectedEvent` | `ClassSelectedEvent<public>:listenable(agent) = external {}` | `agent` がクラスを選択したときに通知する。クラスを選択した `agent` を渡す。 |
| `ClassChangedEvent` | `ClassChangedEvent<public>:listenable(tuple(agent, int)) = external {}` | `agent` のクラスが変わったときに通知する。クラスを選択した `agent` と、プレイヤーが変更した先のクラスを表す `int` を渡す。 |
| `UIClosedEvent` | `UIClosedEvent<public>:listenable(agent) = external {}` | `agent` が UI を閉じたときに通知する。UI を閉じた `agent` を渡す。 |
| `UIOpenedEvent` | `UIOpenedEvent<public>:listenable(agent) = external {}` | UI が開かれたときに通知する。UI を開く原因となった `agent` を渡す。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `Show` | `Agent` に *Class Selector UI* を表示する。 |
