# trigger_device

> 要約: 他のリンクされたデバイスへイベントを中継するデバイス。`agent` が作動させると `TriggeredEvent` を発し、作動した `agent` を送る（いない場合は `false`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to relay events to other linked devices.
trigger_device<public> := class<concrete><final>(trigger_base_device):
    # Signaled when an `agent` triggers this device.
    # Sends the `agent` that used this device. Returns `false` if no `agent` triggered the action (ex: it was triggered through code).
    TriggeredEvent<public>:listenable(?agent) = external {}

    # Triggers this device with `Agent` being passed as the `agent` that triggered the action. Use an `agent` reference when this device is setup to require one (for instance, you want to trigger the device only with a particular `agent`.
    Trigger<public>(Agent:agent):void = external {}

    # Triggers this device, causing it to activate its `TriggeredEvent` event.
    Trigger<public>():void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `TriggeredEvent` | `TriggeredEvent<public>:listenable(?agent) = external {}` | Signaled when an `agent` triggers this device. Sends the `agent` that used this device. Returns `false` if no `agent` triggered the action (ex: it was triggered |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Trigger](Trigger.md) | Triggers this device with `Agent` being passed as the `agent` that triggered the action. Use an `agent` reference when t |

## 実機での挙動
<!-- CHK:BEGIN -->
