# player_marker_device

> 要約: ミニマップ上に `agent` の位置を示し、マークした `agent` に表示する情報を設定するデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to mark an `agent`'s position on the minimap and configure the information shown for marked `agent`s.
# 
# Example configuration options:
# * Health and shield bars for marked players.
# * Distance to a marked player.
# 
# Example marker appearance options:
# * Customized text label displayed on marked players.
# * Alternative minimap icon and icon color.
player_marker_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the first item type monitored on marked agents has changed.
    # Sends the marked `agent`.
    FirstItemValueChangedEvent<public>:listenable(agent) = external {}

    # Signaled when the second item type monitored on marked agents has changed.
    # Sends the marked `agent`.
    SecondItemValueChangedEvent<public>:listenable(agent) = external {}

    # Signaled when a marked `agent` meets the quantity condition for the first monitored item type (e.g. Fewer Than, Equal To, More Than X).
    # Sends the marked `agent`.
    FirstItemValueReachedEvent<public>:listenable(agent) = external {}

    # Signaled when a marked `agent` meets the quantity condition for the second monitored item type (e.g. Fewer Than, Equal To, More Than X).
    # Sends the marked `agent`.
    SecondItemValueReachedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Attaches a marker to `Agent`.
    Attach<public>(Agent:agent):void = external {}

    # Detaches a marker from `Agent`.
    Detach<public>(Agent:agent):void = external {}

    # Detaches markers from all marked `agent`s.
    DetachFromAll<public>():void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `FirstItemValueChangedEvent` | `FirstItemValueChangedEvent<public>:listenable(agent) = external {}` | マークした agent の、監視している 1 つ目のアイテム種類が変化したときに通知する。マークされた `agent` を送る。 |
| `SecondItemValueChangedEvent` | `SecondItemValueChangedEvent<public>:listenable(agent) = external {}` | マークした agent の、監視している 2 つ目のアイテム種類が変化したときに通知する。マークされた `agent` を送る。 |
| `FirstItemValueReachedEvent` | `FirstItemValueReachedEvent<public>:listenable(agent) = external {}` | マークされた `agent` が、監視している 1 つ目のアイテム種類の数量条件（Fewer Than、Equal To、More Than X など）を満たしたときに通知する。マークされた `agent` を送る。 |
| `SecondItemValueReachedEvent` | `SecondItemValueReachedEvent<public>:listenable(agent) = external {}` | マークされた `agent` が、監視している 2 つ目のアイテム種類の数量条件（Fewer Than、Equal To、More Than X など）を満たしたときに通知する。マークされた `agent` を送る。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `Attach` | `Agent`にマーカーを取り付ける。 |
| `Detach` | `Agent`からマーカーを外す。 |
| `DetachFromAll` | マーカーが付いているすべての`agent`からマーカーを外す。 |
