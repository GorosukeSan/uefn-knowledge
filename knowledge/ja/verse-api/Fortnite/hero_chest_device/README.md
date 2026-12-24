# hero_chest_device

> 要約: 施錠・解錠できる壊せないチェスト。`enableable` を実装する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# An indestructible chest that can be locked and unlocked.
hero_chest_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Enable the device, allowing interaction.
    Enable<override>():void = external {}

    # Disable the device. While disabled, the chest can't be interacted with.
    Disable<override>():void = external {}

    # Succeeds if the device is enabled, fails if it's disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Triggers whenever the chest is opened, returning the `agent` who opened it if applicable.
    OpenEvent<public>:listenable(?agent) = external {}

    # Open the chest.
    Open<public>():void = external {}

    # Succeeds if the chest is currently open, fails if it's closed.
    IsOpen<public>()<transacts><decides>:void = external {}

    # Lock the chest for everyone, and set this chest's default state to Locked.
    LockForAll<public>():void = external {}

    # Unlock the chest for everyone, and set this chest's default state to Unlocked.
    UnlockForAll<public>():void = external {}

    # Succeeds if the chest's default locked state is Locked.
    #  * The default locked state is initialized by the *Start Locked* user option and is overridden by *LockForAll* and *UnlockForAll*.
    IsLockedForAll<public>()<transacts><decides>:void = external {}

    # Lock the chest for `Agent`. Has no effect if the chest is open.
    Lock<public>(Agent:agent):void = external {}

    # Unlock the chest for `Agent`. Has no effect if the chest is open.
    Unlock<public>(Agent:agent):void = external {}

    # Succeeds if the chest is locked for `Agent`.
    IsLocked<public>(Agent:agent)<transacts><decides>:void = external {}

    # Close the chest, refresh its loot, and set the chest to its default locked state for everyone.
    #  * The default locked state is initialized by the *Start Locked* user option and is overridden by *LockForAll* and *UnlockForAll*.
    (/Fortnite.com/Devices/hero_chest_device:)Reset<public>():void = external {}

    # Determines the hologram that appears above the chest, as well as the loot the chest contains.
    #  * From low to high, the ranks are C, B, A, and S.
    var ChestRank<public>:hero_chest_rank = external {}

    # Returns the chest rank as a `string`.
    GetRankAsString<public>():string = external {}

    # Whether to show the rank hologram while the chest is closed.
    var ShowHologram<public>:logic = external {}

    # Main text shown when interacting while the chest is locked.
    #  * The default is 'Rank X Chest' where X is the value of *Rank*.
    var LockedLabel<public>:message = external {}

    # Additional text shown when interacting while the chest is locked.
    #  * By default, this says 'Unable to open'.
    var LockedSublabel<public>:message = external {}

    # Descriptive text shown when interacting while the chest is locked.
    #  * By default, this says 'You cannot open this right now.'.
    var LockedDescription<public>:message = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `OpenEvent` | `OpenEvent<public>:listenable(?agent) = external {}` | 宝箱が開けられるたびに発生し、該当する場合は開けた`agent`を返す。 |
| `ChestRank` | `var ChestRank<public>:hero_chest_rank = external {}` | 宝箱の上に出るホログラムと、宝箱に入っている戦利品を決める。* ランクは低い順にC、B、A、S。 |
| `ShowHologram` | `var ShowHologram<public>:logic = external {}` | 宝箱が閉じている間、ランクのホログラムを表示するかどうか。 |
| `LockedLabel` | `var LockedLabel<public>:message = external {}` | 宝箱がロックされているときにインタラクトすると表示されるメインの文字。* 標準では'Rank X Chest'（Xは*Rank*の値）。 |
| `LockedSublabel` | `var LockedSublabel<public>:message = external {}` | 宝箱がロックされているときにインタラクトすると表示される追加の文字。* 標準では'Unable to open'。 |
| `LockedDescription` | `var LockedDescription<public>:message = external {}` | 宝箱がロックされているときにインタラクトすると表示される説明の文字。* 標準では'You cannot open this right now.'。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | デバイスを有効にし、操作できるようにする。 |
| `Disable` | デバイスを無効にする。無効の間はチェストを操作できない。 |
| `IsEnabled` | デバイスが有効なら成功し、無効なら失敗する（`<decides>`）。 |
| `Open` | チェストを開く。 |
| `IsOpen` | チェストが現在開いていれば成功し、閉じていれば失敗する（`<decides>`）。 |
| `LockForAll` | チェストをすべての人に対してロックし、既定のロック状態をロックにする。 |
| `UnlockForAll` | チェストをすべての人に対してアンロックし、既定のロック状態をアンロックにする。 |
| `IsLockedForAll` | チェストの既定のロック状態がロックなら成功する（`<decides>`）。 |
| `Lock` | チェストを`Agent`に対してロックする。チェストが開いている場合は効果がない。 |
| `Unlock` | チェストを`Agent`に対してアンロックする。チェストが開いている場合は効果がない。 |
| `IsLocked` | チェストが`Agent`に対してロックされていれば成功する（`<decides>`）。 |
| `Reset` | チェストを閉じ、中身を再抽選し、すべての人に対して既定のロック状態に戻す。 |
| `GetRankAsString` | チェストのランクを`string`で返す。 |
