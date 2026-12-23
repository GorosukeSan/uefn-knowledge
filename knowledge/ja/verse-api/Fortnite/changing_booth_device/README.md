# changing_booth_device

> 要約: ゲーム中にプレイヤーが衣装を着替えられるようにするデバイス。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Allows players to change their outfit in game!
changing_booth_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when a `player` enters the changing booth device.
    PlayerEnterEvent<public>:listenable(player) = external {}

    # Signaled when a `player` exits the changing booth device.
    PlayerExitEvent<public>:listenable(player) = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `PlayerEnterEvent` | `PlayerEnterEvent<public>:listenable(player) = external {}` | Signaled when a `player` enters the changing booth device. |
| `PlayerExitEvent` | `PlayerExitEvent<public>:listenable(player) = external {}` | Signaled when a `player` exits the changing booth device. |

## 実機での挙動
<!-- CHK:BEGIN -->
