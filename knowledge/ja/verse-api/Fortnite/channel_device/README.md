# channel_device

> 要約: 受け取った信号ごとにイベントを送る単純な中継デバイス。複数のデバイスをつなぐのに使え、プレイスペースへのイベント送信も可能。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Sends an Event for every signal it receives. A simple relay to connect multiple devices together.
# It can also broadcast an event to the playspace and listen for any other channel devices broadcasting
# to the playspace.
channel_device<public> := class<concrete><final>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ReceivedTransmitEvent` | `ReceivedTransmitEvent<public>:listenable(?agent) = external {}` | Signaled when either `Transmit` is called. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Transmit](Transmit.md) | Calls `ReceivedTransmitEvent`, optionally with `Agent` as the instigator. |
