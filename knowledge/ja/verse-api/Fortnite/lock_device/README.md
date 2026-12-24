# lock_device

> 要約: ドアの状態とアクセス可否をカスタマイズするデバイス。ドアが付いたアセットでのみ動作する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to customize the state and accessibility of doors. `lock_device` only works with assets that have a door attached.
lock_device<public> := class<concrete><final>(creative_device_base):
    # Locks the door. `Agent` is the instigator of the action.
    Lock<public>(Agent:agent):void = external {}

    # Unlocks the door. `Agent` is the instigator of the action.
    Unlock<public>(Agent:agent):void = external {}

    # Toggles between `Lock` and `Unlock`. `Agent` is the instigator of the action.
    ToggleLocked<public>(Agent:agent):void = external {}

    # Opens the door. `Agent` is the instigator of the action.
    Open<public>(Agent:agent):void = external {}

    # Closes the door. `Agent` is the instigator of the action.
    Close<public>(Agent:agent):void = external {}

    # Toggles between `Open` and `Close`. `Agent` is the instigator of the action.
    ToggleOpened<public>(Agent:agent):void = external {}
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Lock` | ドアをロックする。`Agent`は操作の実行者。 |
| `Unlock` | ドアのロックを解除する。`Agent`は操作の実行者。 |
| `ToggleLocked` | ロックとアンロックを切り替える。`Agent`は操作の実行者。 |
| `Open` | ドアを開ける。`Agent`は操作の実行者。 |
| `Close` | ドアを閉じる。`Agent`は操作の実行者。 |
| `ToggleOpened` | 開くと閉じるを切り替える。`Agent`は操作の実行者。 |
