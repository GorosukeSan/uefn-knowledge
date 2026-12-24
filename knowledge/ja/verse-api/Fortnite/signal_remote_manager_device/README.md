# signal_remote_manager_device

> 要約: Signal Remote アイテムが送る Primary / Secondary シグナルにカスタム応答を設定するデバイス。`PrimarySignalEvent` と `SecondarySignalEvent` を持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to trigger a custom response to a *Primary* or *Secondary* signal, sent by a *Signal Remote* item.
signal_remote_manager_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when a player has triggered the *Primary* signal using a *Signal Remote* item.
    # Sends the `agent` that triggered the signal.
    PrimarySignalEvent<public>:listenable(agent) = external {}

    # Signaled when a player has triggered the *Secondary* signal using a *Signal Remote* item.
    # Sends the `agent` that triggered the signal.
    SecondarySignalEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `PrimarySignalEvent` | `PrimarySignalEvent<public>:listenable(agent) = external {}` | プレイヤーが *Signal Remote* アイテムで *Primary* シグナルを発したときに通知する。シグナルを発した `agent` を送る。 |
| `SecondarySignalEvent` | `SecondarySignalEvent<public>:listenable(agent) = external {}` | プレイヤーが *Signal Remote* アイテムで *Secondary* シグナルを発したときに通知する。シグナルを発した `agent` を送る。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | このデバイスを有効にする。 |
| [Disable](Disable.md) | このデバイスを無効にする。 |
