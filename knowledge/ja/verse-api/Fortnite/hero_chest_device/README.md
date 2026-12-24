# hero_chest_device

> 要約: 壊せない宝箱です。鍵を全員分でも1人分でも掛け外しでき、ランクで中身が変わります。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
条件を満たした人だけが開けられる、ごほうびの宝箱に使います。宝箱のように中から物が出るデバイスは、開け方で選びます。

| 場面 | 使うデバイス |
| --- | --- |
| 条件を満たした人だけに開けさせる | `hero_chest_device` |
| 壊して開ける。中から仲間が出てくる | [hive_stash_device](../hive_stash_device/README.md) |
| 地面に置いて、誰でも拾える | [item_spawner_device](../item_spawner_device/README.md) |
| 決まった人へ直接渡す | [item_granter_device](../item_granter_device/README.md) |

## 使い方
次の例は、番人を倒した人だけに開けられる宝箱です。開いてから60秒後に閉じ、中身を入れ直します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

guardian_reward_device := class(creative_device):

    @editable
    Guardian:creature_placer_device = creature_placer_device{}

    @editable
    Chest:hero_chest_device = hero_chest_device{}

    # 開けられるのを待つ長さの上限
    @editable
    MaxOpenWaitSeconds:float = 120.0

    @editable
    RefillSeconds:float = 60.0

    OnBegin<override>()<suspends>:void =
        Chest.LockForAll()
        loop:
            MaybeWinner := Guardian.EliminatedEvent.Await()
            # 乗り物などで倒れたときは、番人を出し直す
            if (Winner := MaybeWinner?):
                Chest.Unlock(Winner)
                # 開けずに島を抜けた人を、いつまでも待たない
                race:
                    Chest.OpenEvent.Await()
                    Sleep(MaxOpenWaitSeconds)
                Sleep(RefillSeconds)
                Chest.Reset()
            Guardian.Spawn()
```

最初の番人は、[creature_placer_device](../creature_placer_device/README.md)のデフォルトの設定のまま、人が近づくと現れます。コードから出すのは2体目からです。人が離れても番人が消えないように、「デスポーンタイプ」（*Despawn Type*）は「デスポーンしない」（*Do Not Despawn*）にしておきます。

鍵には「全員のデフォルト」と「その人だけの状態」の2つがあります。`LockForAll`でデフォルトを閉めておき、条件を満たした人にだけ`Unlock(Agent)`を呼ぶのが基本の形です。

`Reset`は、宝箱を閉じて中身を入れ直し、全員の鍵をデフォルトに戻します。例ではデフォルトが「閉」なので、前に開けた人も、次は番人を倒し直すことになります。

### 開かない理由を伝える
鍵が掛かっているときの文は、3つに分かれています。何をすれば開くのかを`LockedDescription`に書いておくと、遊ぶ人が迷いません。

```verse
# クラスの中
HintText<localizes>:message = "広場の番人を倒すと開きます。"

# OnBegin の中
set Chest.LockedDescription = HintText
```

### 中身の良さを変える
`ChestRank`に[hero_chest_rank](../hero_chest_rank/README.md)を入れると、中身と、上に浮かぶランクの表示が変わります。開けるまでランクを隠すなら、`ShowHologram`を`false`にします。

## 動きと注意点
- 開いている宝箱に`Lock(Agent)`や`Unlock(Agent)`を呼んでも、何も起きません。閉めてから掛け直すなら`Reset`を使います。
- `Open()`はコードから開ける関数です。開けた人を渡せないので、`OpenEvent`の`?agent`は空のことがあると考えて受けます。
- `IsLockedForAll[]`が調べるのはデフォルトの状態だけです。その人が開けられるかは`IsLocked[Agent]`で調べます。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `OpenEvent` | `listenable(?agent)` | 開いたときに届く。開けた人が分かれば渡す。 |
| `ChestRank` | `hero_chest_rank` | ランク。中身と、上に浮かぶ表示が変わる。 |
| `ShowHologram` | `logic` | 閉じている間もランクを浮かべて見せるか。 |
| `LockedLabel` | `message` | 鍵が掛かっているときに出る主な文。デフォルトは`Rank X Chest`。 |
| `LockedSublabel` | `message` | 鍵が掛かっているときに出る補足の文。デフォルトは`Unable to open`。 |
| `LockedDescription` | `message` | 鍵が掛かっているときに出る説明の文。デフォルトは`You cannot open this right now.`。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 操作できるようにする。 |
| `Disable` | 操作できないようにする。 |
| `IsEnabled` | 有効なら成功する。 |
| `Open` | 宝箱を開ける。 |
| `IsOpen` | 開いていれば成功する。 |
| `LockForAll` | 全員の鍵を閉め、デフォルトも「閉」にする。 |
| `UnlockForAll` | 全員の鍵を開け、デフォルトも「開」にする。 |
| `IsLockedForAll` | デフォルトが「閉」なら成功する。最初のデフォルトは設定*Start Locked*。 |
| `Lock` | その人の鍵を閉める。開いている間は効かない。 |
| `Unlock` | その人の鍵を開ける。開いている間は効かない。 |
| `IsLocked` | その人の鍵が閉まっていれば成功する。 |
| `Reset` | 閉じて中身を入れ直し、全員の鍵をデフォルトに戻す。 |
| `GetRankAsString` | ランクを`string`で返す。 |
