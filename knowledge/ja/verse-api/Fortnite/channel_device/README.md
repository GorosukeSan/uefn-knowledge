# channel_device

> 要約: 受け取った信号ごとにイベントを送る単純な中継デバイス。複数のデバイスをつなぐのに使え、プレイスペースへのイベント送信も可能。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sends an Event for every signal it receives. A simple relay to connect multiple devices together.
# It can also broadcast an event to the playspace and listen for any other channel devices broadcasting
# to the playspace.
channel_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when either `Transmit` is called.
    ReceivedTransmitEvent<public>:listenable(?agent) = external {}

    # Calls `ReceivedTransmitEvent`, optionally with `Agent` as the instigator.
    Transmit<public>(Agent:?agent):void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ReceivedTransmitEvent` | `ReceivedTransmitEvent<public>:listenable(?agent) = external {}` | Signaled when either `Transmit` is called. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Transmit](Transmit.md) | Calls `ReceivedTransmitEvent`, optionally with `Agent` as the instigator. |

## 実機での挙動
<!-- CHK:BEGIN -->
