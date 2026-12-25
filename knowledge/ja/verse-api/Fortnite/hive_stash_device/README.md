# hive_stash_device

> 要約: 壊すかインタラクトして開ける、生き物を思わせる見た目の入れ物です。中から仲間のガードやNPCを助け出したり、アイテムを出したりできます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
「捕まっている仲間を助け出す」場面に使います。鍵の掛かる宝箱なら[hero_chest_device](../hero_chest_device/README.md)です（[選び方](../hero_chest_device/README.md)）。

## 使い方
中から人を出すには、[guard_spawner_device](../guard_spawner_device/README.md)か[npc_spawner_device](../npc_spawner_device/README.md)を`SetLinkedSpawner`で結び付けます。開くとスポナーが動き、出てきたガードがスタッシュから降りてきます。

次の例は、助けたガードがそのまま味方になるスタッシュです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

rescue_mission_device := class(creative_device):

    @editable
    Stash:hive_stash_device = hive_stash_device{}

    @editable
    AllySpawner:guard_spawner_device = guard_spawner_device{}

    OnBegin<override>()<suspends>:void =
        AllySpawner.SetGuardsHireable()
        Stash.SetLinkedSpawner(AllySpawner)
        set Stash.HiveStashStyle = hive_stash_style.Trapped
        MaybeRescuer := Stash.OpenEvent.Await()
        Stash.RescueAnimationEndEvent.Await()
        # 開けた人が分からないこともある
        if (Rescuer := MaybeRescuer?):
            AllySpawner.Hire(Rescuer)
```

ガードスポナーは、「タイマーでスポーン」（*Spawn on Timer*）をオフ、「スポーン回数」（*Spawn Count*）を1にしておきます。時間で出る設定だと、スタッシュを開ける前からスポナーの場所にガードが現れます。「スポーン回数」のデフォルトは4です。

`CanDropItems`のデフォルトは`true`なので、助け出すのと一緒にアイテムも出ます。仲間だけを出すなら`false`にします。

雇うのを`RescueEvent`ではなく`RescueAnimationEndEvent`まで待っているのは、スタッシュから降りる動きが終わってから、仲間として動き出させるためです。

見た目を決める`HiveStashStyle`は、中身とは関係がありません。[hive_stash_style](../hive_stash_style/README.md)を`Trapped`にしても、スポナーを結び付けていなければ誰も出てきません。反対に、見た目を空にしておいて中から敵を出すこともできます。

### 倒された仲間をスタッシュに入れる
`SetLinkedSpawnerFromAgent[Agent]`は、その`agent`を出したスポナーを探して結び付けます。次のどちらかに当たると失敗します。

- ガードかNPCのスポナーから出た`agent`ではない（プレイヤーなど）
- もう倒されている

倒された後では間に合わないので、連れて歩いている間に結び付けておきます。

```verse
# 連れている仲間の出どころを覚えさせる
if (Stash.SetLinkedSpawnerFromAgent[Companion]):
    set Stash.HiveStashStyle = hive_stash_style.Trapped
```

### 今いる人をスタッシュから登場させる
`RescueAgent(Agent)`は、新しく出すのではなく、今いる人をスタッシュへテレポートさせます。閉じていれば先に破裂して開きますが、このとき結び付けたスポナーは動きません。結び付きも残ります。ゲームを抜けた人など、テレポートできない相手には何も起きません。

## 動きと注意点
- 出てきたガードやNPCは、スポナー側の上限と数に従います。開いたのに誰も出ないときは、スポナーの上限を見ます。
- `Disable`で止まるのは操作だけです。ダメージで体力が減り、開くことは止まりません。完全に守るなら`CanBeDamaged`も`false`にします。
- `Reset`は閉じて体力を満タンに戻し、見た目やアイテムの設定も最初の値に戻します。助け出す動きの途中では効きません。
- `Reset`してもスポナーとの結び付きは残ります。消したいときは`ShouldKeepLinkOnReset`を`false`にしておくか、`ClearSpawnerLink`を呼びます。
- 降りる動きは、普通のプレイヤーとスケルトンが違うキャラクターでは崩れることがあります。`ShouldPlayRescuedAnimation`を`false`にすると、動きを省けます。

## 宣言
```verse
# A strange organic object that may have something or someone inside of it.
hive_stash_device<public> := class<concrete><final>(creative_device_base, enableable, healthful):
    # Enable the device, allowing players to interact with it.
    Enable<override>():void = external {}

    # Disable the device, preventing players from interacting with it. Changes to health and state, such as those caused by damage, can still be applied.
    Disable<override>():void = external {}

    # Succeeds if the device is enabled, fails if it's disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Get the device's current health.
    GetHealth<override>()<transacts>:float = external {}

    # Set the device's current health.
    SetHealth<override>(Health:float)<transacts>:void = external {}

    # Get the device's current maximum health.
    GetMaxHealth<override>()<transacts>:float = external {}

    # Set the device's current maximum health.
    SetMaxHealth<override>(MaxHealth:float)<transacts>:void = external {}

    # Triggers whenever the hive stash is opened, returning the instigating `agent` if applicable.
    OpenEvent<public>:listenable(?agent) = external {}

    # Triggers whenever an `agent` is rescued, either by the hive stash opening with a linked spawner, or by calling `RescueAgent` while the hive stash is closed.
    #  * Returns the rescued `agent`.
    RescueEvent<public>:listenable(agent) = external {}

    # Triggers when the rescue animation ends.
    #  * Returns the rescued `agent`.
    RescueAnimationEndEvent<public>:listenable(agent) = external {}

    # If `Agent` was spawned by a `guard_spawner_device` or `npc_spawner_device`, link the hive stash to that spawner. This overrides the hive stash's existing link if one exists.
    #  * Fails if `Agent` is not from a `guard_spawner_device` or `npc_spawner_device`, or if `Agent` was already eliminated.
    #  * If the hive stash opens with a linked spawner, trigger the spawner and rescue the resulting `agent` from the hive stash.
    #  * The rescued `agent` respects its spawner's events, functions, spawn count, and spawn limits.
    SetLinkedSpawnerFromAgent<public>(Agent:agent)<transacts><decides>:void = external {}

    # Link the hive stash to `GuardSpawner`. This overrides the hive stash's existing link if one exists.
    #  * If the hive stash opens with a linked spawner, trigger the spawner and rescue the resulting `agent` from the hive stash.
    #  * The rescued `agent` respects its spawner's events, functions, spawn count, and spawn limits.
    SetLinkedSpawner<public>(GuardSpawner:guard_spawner_device):void = external {}

    # Link the hive stash to `NPCSpawner`. This overrides the hive stash's existing link if one exists.
    #  * If the hive stash opens with a linked spawner, trigger the spawner and rescue the resulting `agent` from the hive stash.
    #  * The rescued `agent` respects its spawner's events, functions, spawn count, and spawn limits.
    SetLinkedSpawner<public>(NPCSpawner:npc_spawner_device):void = external {}

    # Clear the link between the hive stash and a spawner device.
    ClearSpawnerLink<public>():void = external {}

    # Succeeds if the device currently has a linked spawner, fails otherwise.
    HasLinkedSpawner<public>()<transacts><decides>:void = external {}

    # Open the hive stash. If a spawner is linked, trigger it and rescue the resulting `agent` from the hive stash.
    #  * When the `agent` is rescued, if `ShouldPlayRescuedAnimation` is `true`, they will play a short animation to get off the hive stash.
    Open<public>():void = external {}

    # Succeeds if the hive stash is currently open, fails otherwise.
    IsOpen<public>()<transacts><decides>:void = external {}

    # Teleport `Agent` to the hive stash. If `ShouldPlayRescuedAnimation` is `true`, they will play a short animation to get off the hive stash.
    #  * If the hive stash is closed, it will burst open first, ignoring a linked spawner. This will not clear a linked spawner.
    #  * Has no effect if `Agent` cannot be teleported for any reason, such as not being in the game anymore.
    RescueAgent<public>(Agent:agent):void = external {}

    # Reset the hive stash. This closes it, sets it to full health, and sets `ShouldPlayRescuedAnimation`, `CanBeDamaged`, `CanDropItems`, `InteractTextOverride`, and `HiveStashStyle` to their initial values.
    #  * This can also clear the link to a spawner depending on `ShouldKeepLinkOnReset`.
    #  * The hive stash will not reset if the rescue animation is currently playing.
    (/Fortnite.com/Devices/hive_stash_device:)Reset<public>():void = external {}

    # Whether to keep or clear a spawner link when `Reset` is called. Links can always be cleared with `ClearSpawnerLink`.
    #  * `true` by default.
    var ShouldKeepLinkOnReset<public>:logic = external {}

    # Whether an `agent` spawned from registered data or teleported by `FreeAgent` plays a short animation to get them off the hive stash.
    #  * The animation may not work properly on skeletons other than the average player skeleton.
    #  * `true` by default.
    var ShouldPlayRescuedAnimation<public>:logic = external {}

    # Whether the hive stash can be damaged.
    #  * `true` by default.
    var CanBeDamaged<public>:logic = external {}

    # Whether the hive stash drops items when opened. This can happen in addition to an `agent` being rescued.
    #  * `true` by default.
    var CanDropItems<public>:logic = external {}

    # If set, this overrides the text shown when interacting while the hive stash is closed.
    var InteractTextOverride<public>:message = external {}

    # Determines what players can see inside the hive stash, as well as its interaction text. This does not affect what comes out of the hive stash when it opens.
    # See `SetLinkedSpawner` and `SetLinkedSpawnerFromAgent` for more information.
    #  * `Empty` shows nothing and says `Break Open`.
    #  * `Loot` shows a chest and says `Break Open`.
    #  * `Trapped` shows a floating character and says `Rescue`.
    var HiveStashStyle<public>:hive_stash_style = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `OpenEvent` | `listenable(?agent)` | 開いたときに届く。開けた人が分かれば渡す。 |
| `RescueEvent` | `listenable(agent)` | 助け出された`agent`を渡す。スポナーから出たときと、閉じた状態で`RescueAgent`を呼んだときに届く。 |
| `RescueAnimationEndEvent` | `listenable(agent)` | 降りる動きが終わった`agent`を渡す。 |
| `ShouldKeepLinkOnReset` | `logic` | `Reset`でスポナーとの結び付きを残すか。デフォルトは`true`。 |
| `ShouldPlayRescuedAnimation` | `logic` | 出てきた人が降りる動きをするか。デフォルトは`true`。 |
| `CanBeDamaged` | `logic` | ダメージを受けるか。デフォルトは`true`。 |
| `CanDropItems` | `logic` | 開いたときにアイテムも落とすか。デフォルトは`true`。 |
| `InteractTextOverride` | `message` | 閉じているときのインタラクトの文を置き換える。 |
| `HiveStashStyle` | `hive_stash_style` | 中に見える物と、インタラクトの文。中身は変わらない。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 操作できるようにする。 |
| `Disable` | 操作できないようにする。ダメージは受ける。 |
| `IsEnabled` | 有効なら成功する。 |
| `GetHealth` | 今の体力を返す。 |
| `SetHealth` | 今の体力を決める。 |
| `GetMaxHealth` | 体力の最大値を返す。 |
| `SetMaxHealth` | 体力の最大値を決める。 |
| `SetLinkedSpawnerFromAgent` | その`agent`を出したスポナーを結び付ける。プレイヤーや、倒された後の相手では失敗する。 |
| `SetLinkedSpawner` | ガードかNPCのスポナーを結び付ける。前の結び付きは上書きされる。 |
| `ClearSpawnerLink` | スポナーとの結び付きを消す。 |
| `HasLinkedSpawner` | スポナーが結び付いていれば成功する。 |
| `Open` | 開ける。結び付いたスポナーがあれば、中から出す。 |
| `IsOpen` | 開いていれば成功する。 |
| `RescueAgent` | 今いる人をスタッシュへテレポートさせる。閉じていれば先に開く。 |
| `Reset` | 閉じて体力を満タンにし、設定を最初の値に戻す。 |
