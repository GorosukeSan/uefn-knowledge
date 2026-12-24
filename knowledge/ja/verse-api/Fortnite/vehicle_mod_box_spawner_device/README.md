# vehicle_mod_box_spawner_device

> 要約: 車で突っ込むと改造パーツ（MOD）が付く箱を出すデバイスです。どのMODを出すか、箱がいつ復活するか、誰に付けるかをVerseから決められます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
コース上にパワーアップを並べるレースや、車を強化していくゲームに使います。置いただけでも、箱は自動で出て、壊すと一定時間で復活します。Verseが要るのは、「3周目だけ強いMODを出す」「チームによって付けるMODを変える」のように、条件で変えたいときです。

番号でMODを指定する機能は、詳細パネルの「スポーン可能なMOD」（*Possible Mods*）を「カスタムリスト」（*Custom List*）にしたときだけ使えます。番号は`0`がリストの1番目です。

## 使い方
箱を壊しても自動ではMODを付けず、壊した回数に合わせて、リストの上から順に強いMODを付ける例です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Vehicles }
using { /Verse.org/Simulation }

mod_upgrade_device := class(creative_device):

    # Possible Mods を Custom List にして、弱い順に並べておく
    @editable
    BoxSpawner:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    # 運転手ごとの、壊した箱の数
    var BrokenCounts:[agent]int = map{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        BoxSpawner.SetOverrideModApplyEvent(true)
        set Subscriptions = array{BoxSpawner.ModApplyOverriddenEvent.Subscribe(OnBoxBroken)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnBoxBroken(MaybeDriver:?agent, Vehicle:fort_vehicle, BoxIndex:int):void =
        if (Driver := MaybeDriver?):
            UpgradeIndex := BrokenCounts[Driver] or 0
            if (set BrokenCounts[Driver] = UpgradeIndex + 1) {}
            # リストを使い切ったら、箱に入っていた MOD を付ける
            if (BoxSpawner.TryApplyModByVehicle[UpgradeIndex, Vehicle] or BoxSpawner.TryApplyModByVehicle[BoxIndex, Vehicle]) {}
```

「スポーン可能なMOD」は、デフォルトでは「全て」です。リストの番号で選べるように「カスタムリスト」へ変え、付けたいMODを順に入れておきます。

`SetOverrideModApplyEvent(true)`にすると、箱を壊したときにMODが付かなくなり、代わりに`ModApplyOverriddenEvent`が、運転手・車・番号を渡してきます。どのMODを付けるかを自分で決めて、`TryApplyModByVehicle`で付けます。

`TryApplyModByVehicle`が失敗するのは、デバイスが無効、`Custom List`でない、番号がリストに無い、のどれかのときです。例では、リストより多く壊した人の番号が失敗するので、そのときは箱に入っていたMODを付けています。`if (not TryApplyModByVehicle[…])`とは書きません。成功すると`not`が失敗になり、付けたMODもロールバックで無かったことになるためです。

### 決めたMODの箱を出す
すぐに出し直すなら`SpawnModBoxByIndex`、今の箱はそのままで次だけ変えるなら`SetNextModIndex`です。リストを順番に回すなら`CycleToNextValidIndex`を呼びます。番号を計算で出したときは、先に`IsValidIndex`で確かめます。

```verse
if (BoxSpawner.IsValidIndex[NextIndex]):
    BoxSpawner.SpawnModBoxByIndex(NextIndex)
```

使えない番号を`SpawnModBoxByIndex`に渡しても、エラーは出ず、箱も出ません（v44.00）。

### リスポーンの時間を変える
`SetRespawnTimer`は、今動いているタイマーの残りと、次からの長さの両方を変えます。v44.00の元の値は30秒でした。`DespawnBox`で箱を片付けると、リスポーンのタイマーも止まります。また出したいときは、`SpawnBox`ですぐに出すか、`StartSpawnTimer`で待ってから出します。タイマーを変える関数と`DespawnBox`は、デバイスが有効な間に呼びます。

## 動きと注意点
- `Custom List`でないときは、イベントで届く番号も`GetCurrentIndex`も`-1`です。番号を配列のインデックスに使う前に確かめてください。
- 無効にしても、出ていた箱について`IsSpawned`は成功したままでした（v44.00）。箱に触れるかどうかは`IsEnabled`と合わせて判断します。
- 無効の間に`SpawnBox`を呼んでも`BoxSpawnedEvent`は届かず、出した回数も増えません。それでも`IsSpawned`は成功しました。`Enable`のあとに出し直すと、どちらも元どおり動きました（v44.00）。
- `BoxDestroyedEvent`は、MODが付いたかどうかに関係なく、箱が壊れると届きます。付いたことを知りたいなら`ModAppliedEvent`、付かなかったことは`ModApplyFailedEvent`、リストの`No Mod`だったときは`NoModEvent`です。`DespawnBox`で消したときは、`BoxDestroyedEvent`は届きません。
- 箱の名前と、車に乗らずに近づいたときの説明文は50文字までで、`{ } < > \ / |`は使えません。

## 宣言
```verse
# Used to spawn customizable boxes containing vehicle mods. Hit a box with a vehicle to apply the mod.
vehicle_mod_box_spawner_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Enable the device and start the spawn timer. While enabled, it can spawn vehicle mod boxes, and those boxes can be interacted with.
    Enable<override>():void = external {}

    # Disable the device and clear any active spawn timer. While disabled, it will be hidden and vehicle mod boxes will not spawn.
    Disable<override>():void = external {}

    # Succeeds if the object is enabled, fails if it's disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Contains the custom settings for *Overall Visual Style*, which can be individually set and returned.
    var<private> ModBoxOverallSettings<public>:vehicle_mod_box_settings = external {}

    # An array containing the custom settings for each entry in the device's custom list.
    #  * Index `0` applies to Custom List Mod 1, index `1` applies to Custom List Mod 2, and so on.
    #  * The contents of each entry in the array can be individually set and returned.
    #  * If *Possible Mods* is not set to `Custom List`, this array will be empty.
    var<private> ModBoxCustomListSettings<public>:[]vehicle_mod_box_settings = external {}

    # Triggers whenever the mod box spawns.
    #  * Returns the index `int` of the chosen mod in the device's list, starting with `0` for Custom List Mod 1.
    # If *Possible Mods* is not set to `Custom List`, `int` will be `-1`.
    BoxSpawnedEvent<public>:listenable(int) = external {}

    # Triggers whenever the mod box is destroyed regardless of whether a mod was applied.
    # Returns tuple:
    #  * 0: The `agent` that triggered this event, if applicable.
    #  * 1: The index `int` of the chosen mod in the device's list, starting with `0` for Custom List Mod 1.
    # If *Possible Mods* is not set to `Custom List`, `int` will be `-1`.
    BoxDestroyedEvent<public>:listenable(tuple(?agent, int)) = external {}

    # Triggers whenever the mod is applied to a vehicle.
    # Returns tuple:
    #  * 0: The `agent` driving the vehicle, if applicable.
    #  * 1: The `fort_vehicle` the mod applied to.
    #  * 2: The index `int` of the chosen mod in the device's list, starting with `0` for Custom List Mod 1.
    # If *Possible Mods* is not set to `Custom List`, `int` will be `-1`.
    ModAppliedEvent<public>:listenable(tuple(?agent, fort_vehicle, int)) = external {}

    # Triggers whenever the mod fails to apply to a vehicle.
    # Returns tuple:
    #  * 0: The `agent` driving the vehicle, if applicable.
    #  * 1: The `fort_vehicle` the mod failed to apply to.
    #  * 2: The index `int` of the chosen mod in the device's list, starting with `0` for Custom List Mod 1.
    # If *Possible Mods* is not set to `Custom List`, `int` will be `-1`.
    ModApplyFailedEvent<public>:listenable(tuple(?agent, fort_vehicle, int)) = external {}

    # Triggers whenever a `No Mod` entry from a custom list tries to apply to a vehicle.
    # Returns tuple:
    #  * 0: The `agent` driving the vehicle, if applicable.
    #  * 1: The `fort_vehicle` that broke the box.
    #  * 2: The index `int` of the specific `No Mod` entry in the device's list, starting with `0` for Custom List Mod 1.
    NoModEvent<public>:listenable(tuple(?agent, fort_vehicle, int)) = external {}

    # If ModAppliedEvent is overridden (see `SetOverrideModApplyEvent`), breaking a mod box triggers this instead of `ModAppliedEvent`, `ModApplyFailEvent`, or `NoModEvent`.
    # Returns tuple:
    #  * 0: The `agent` driving the vehicle, if applicable.
    #  * 1: The `fort_vehicle` the mod would attempt to apply to.
    #  * 2: The index `int` of the chosen mod in the device's list, starting with `0` for Custom List Mod 1.
    # If *Possible Mods* is not set to `Custom List`, `int` will be `-1`.
    ModApplyOverriddenEvent<public>:listenable(tuple(?agent, fort_vehicle, int)) = external {}

    # Spawn a mod box if the device is enabled. If one is already spawned, spawn a new one without triggering `BoxDestroyEvent`.
    SpawnBox<public>():void = external {}

    # Despawn the box and clear the spawn timer without triggering `BoxDestroyEvent`. The respawn hologram will be visible, but will not progress without `StartSpawnTimer`. The device must be enabled.
    DespawnBox<public>():void = external {}

    # Check if this device currently has a spawned mod box.
    IsSpawned<public>()<transacts><decides>:void = external {}

    # Returns the number of times the device has spawned a mod box.
    GetSpawnCount<public>()<transacts>:int = external {}

    # Despawn the box if necessary without triggering `BoxDestroyEvent`, then start the spawn timer. The device must be enabled.
    StartSpawnTimer<public>():void = external {}

    # Returns the total length of the initial spawn timer in seconds, regardless of the timer's current state.
    GetInitialSpawnTimerLength<public>()<transacts>:float = external {}

    # Set the remaining time (in seconds) on the initial spawn timer (clamped to a minimum of `0.0`). The device must be enabled.
    #  * Even if the initial spawn timer is not currently active, this sets its length.
    SetInitialSpawnTimer<public>(Time:float):void = external {}

    # Returns the total length of the respawn timer in seconds, regardless of the timer's current state.
    GetRespawnTimerLength<public>()<transacts>:float = external {}

    # Set the remaining time (in seconds) on the respawn timer (clamped to a minimum of `0.0`). The device must be enabled.
    #  * This also sets the length of this device's future respawn timers.
    SetRespawnTimer<public>(Time:float):void = external {}

    # Returns the remaining time (in seconds) of the device's active spawn timer.
    #  * If there is no active timer, return `0.0`.
    GetActiveTimerRemaining<public>()<transacts>:float = external {}

    # Returns the current index `int` in the device's list of mod boxes. This value is set whenever the device spawns a new mod box.
    #  * The device's list starts with `0` for Custom List Mod 1.
    #  * If *Possible Mods* is not set to `Custom List` or the device has never spawned a mod box, `int` will be `-1`.
    GetCurrentIndex<public>()<transacts>:int = external {}

    # Succeeds if `Index` is a valid entry in the device's list. Fails if `Index` is an invalid entry or *Possible Mods* is not set to `Custom List`.
    IsValidIndex<public>(Index:int)<transacts><decides>:void = external {}

    # Spawn the same mod box this device spawned before the current one. If a mod box is already spawned, despawn that first without triggering `BoxDestroyEvent`.
    #  * Does nothing if this device is disabled or has not spawned more than one mod box.
    SpawnLastChosenMod<public>():void = external {}

    # If the mod box is spawned, respawn it as the previous valid entry in the list without triggering `BoxDestroyEvent`.
    #  * If the mod box is not spawned, that will be the next mod box.
    #  * The list wraps, which means the last index is considered directly before the first index.
    #  * Does nothing if this device is disabled or *Possible Mods* is not set to `Custom List`.
    CycleToPreviousValidIndex<public>():void = external {}

    # If the mod box is spawned, respawn it as the next valid entry in the list without triggering `BoxDestroyEvent`.
    #  * If the mod box is not spawned, that will be the next mod box.
    #  * The list wraps, which means the first index is considered directly after the last index.
    #  * Does nothing if this device is disabled or *Possible Mods* is not set to `Custom List`.
    CycleToNextValidIndex<public>():void = external {}

    # Set the next mod box to spawn to be the one at `Index` in the device's list.
    #  * The first index in the list is `0` for Custom List Mod 1.
    #  * Does nothing if this device is disabled, *Possible Mods* is not set to `Custom List`, or `Index` is invalid.
    SetNextModIndex<public>(Index:int):void = external {}

    # Spawn the mod box at `Index` in the device's list. If a mod box is already spawned, despawn that first without triggering `BoxDestroyEvent`.
    #  * The first index in the list is `0` for Custom List Mod 1.
    #  * Does nothing if this device is disabled, *Possible Mods* is not set to `Custom List`, or `Index` is invalid.
    SpawnModBoxByIndex<public>(Index:int):void = external {}

    # Apply the mod at `Index` in the device's list to the vehicle that `Agent` is riding.
    #  * The first index in the list is `0` for Custom List Mod 1.
    #  * Triggers `ModAppliedEvent`, `ModApplyFailEvent`, and `NoModEvent` as appropriate, regardless of `SetOverrideModApplyEvent`.
    #  * Fails if this device is disabled, *Possible Mods* is not set to `Custom List`, `Index` or `Agent` is invalid, or `Agent` is not riding a vehicle.
    TryApplyModByAgent<public>(Index:int, Agent:agent)<transacts><decides>:void = external {}

    # Apply the mod at `Index` in the device's list to `Vehicle`.
    #  * The first index in the list is `0` for Custom List Mod 1.
    #  * Triggers `ModAppliedEvent`, `ModApplyFailEvent`, and `NoModEvent` as appropriate, regardless of `SetOverrideModApplyEvent`.
    #  * Fails if this device is disabled, *Possible Mods* is not set to `Custom List`, or `Index` or `Vehicle` is invalid.
    #  * `Vehicle` must be an actual `fort_vehicle`. A vehicle spawner device will not be valid.
    #  * `ModApplyOverriddenEvent`, `ModAppliedEvent`, `ModApplyFailEvent`, and `NoModEvent` are a few ways to get a `fort_vehicle` value.
    TryApplyModByVehicle<public>(Index:int, Vehicle:fort_vehicle)<transacts><decides>:void = external {}

    # If `Override` is `true`, destroying the mod box with a vehicle will trigger `ModApplyOverriddenEvent` and a mod will not be applied.
    #  * In this case, destroying the mod box will not trigger `ModAppliedEvent`, `ModApplyFailEvent`, or `NoModEvent`.
    #  * The values returned by `ModApplyOverriddenEvent` can be used for `TryApplyModByAgent` and `TryApplyModByVehicle`, so the event can be handled manually.
    #  * See `ModApplyOverriddenEvent` for more information.
    SetOverrideModApplyEvent<public>(Override:logic):void = external {}

    # Set this device's mod boxes to use the name `Name`
    #  * The displayed name will not exceed 50 characters.
    #  * The following characters are disallowed: {, }, <, >, \, /, and |.
    SetCustomModBoxName<public>(Name:message):void = external {}

    # Reset the names of this device's mod boxes, if the name has been customized.
    ResetModBoxName<public>():void = external {}

    # Set the `Text` of the tooltip that appears when a player gets close to the mod box without a vehicle.
    #  * The displayed text will not exceed 50 characters.
    #  * The following characters are disallowed: {, }, <, >, \, /, and |.
    SetCustomPlayerTooltipText<public>(Text:message):void = external {}

    # Reset the text of the tooltip that appears when a player gets close to the mod box without a vehicle, if it's been customized.
    ResetPlayerTooltip<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ModBoxOverallSettings` | `vehicle_mod_box_settings` | 箱全体の見た目の設定（*Overall Visual Style*）。中身の[vehicle_mod_box_settings](../vehicle_mod_box_settings/README.md)に、色やアイコンの値が入っている。 |
| `ModBoxCustomListSettings` | `[]vehicle_mod_box_settings` | リストの1件ごとの見た目の設定。`0`が1番目。`Custom List`でなければ空の配列。 |
| `BoxSpawnedEvent` | `listenable(int)` | 箱が出たときに届く。MODの番号を渡す（`Custom List`でなければ`-1`）。 |
| `BoxDestroyedEvent` | `listenable(tuple(?agent, int))` | 箱が壊れたときに届く。壊した人（いなければ空）と番号を渡す。 |
| `ModAppliedEvent` | `listenable(tuple(?agent, fort_vehicle, int))` | MODが付いたときに届く。運転手・車・番号を渡す。 |
| `ModApplyFailedEvent` | `listenable(tuple(?agent, fort_vehicle, int))` | MODを付けられなかったときに届く。運転手・車・番号を渡す。 |
| `NoModEvent` | `listenable(tuple(?agent, fort_vehicle, int))` | リストの`No Mod`の箱を壊したときに届く。運転手・車・番号を渡す。 |
| `ModApplyOverriddenEvent` | `listenable(tuple(?agent, fort_vehicle, int))` | `SetOverrideModApplyEvent(true)`の間に箱を壊すと、上の3つの代わりに届く。運転手・車・番号を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にして、箱を出すタイマーを始める。 |
| `Disable` | 無効にして、動いているタイマーを消す。 |
| `IsEnabled` | 有効なら成功し、無効なら失敗する。 |
| `SpawnBox` | 箱をすぐに出す。すでに出ていれば出し直す。 |
| `DespawnBox` | 箱を消し、タイマーも止める。 |
| `IsSpawned` | 箱が出ていれば成功する。 |
| `GetSpawnCount` | 今までに箱を出した回数を返す。 |
| `StartSpawnTimer` | 箱があれば消してから、出るまでのタイマーを始める。 |
| `GetInitialSpawnTimerLength` | 最初の箱が出るまでの秒数を返す。 |
| `SetInitialSpawnTimer` | 最初の箱が出るまでの秒数を設定する（0.0以上）。 |
| `GetRespawnTimerLength` | 壊れてから次の箱が出るまでの秒数を返す。 |
| `SetRespawnTimer` | 壊れてから次の箱が出るまでの秒数を設定する。動いているタイマーの残りも変わる。 |
| `GetActiveTimerRemaining` | 動いているタイマーの残り秒数を返す。箱が出ているときなど、動いていなければ`0.0`。 |
| `GetCurrentIndex` | 今の箱の番号を返す。`Custom List`でないとき、まだ出していないときは`-1`。 |
| `IsValidIndex` | その番号がリストにあれば成功する。 |
| `SpawnLastChosenMod` | 1つ前に出した箱と同じ物を出す。2回以上出していなければ何も起きない。 |
| `CycleToPreviousValidIndex` | 1つ前の番号へ替える。先頭の前は最後に戻る。 |
| `CycleToNextValidIndex` | 1つ次の番号へ替える。最後の次は先頭に戻る。 |
| `SetNextModIndex` | 次に出す箱の番号を決める。今の箱は変わらない。 |
| `SpawnModBoxByIndex` | 番号を指定して箱を出す。 |
| `TryApplyModByAgent` | 渡した人が乗っている車に、番号のMODを付ける。車に乗っていなければ失敗する。 |
| `TryApplyModByVehicle` | 渡した車に、番号のMODを付ける。渡すのは`fort_vehicle`で、スポナーではない。 |
| `SetOverrideModApplyEvent` | `true`の間、箱を壊してもMODは付かず、`ModApplyOverriddenEvent`だけが届く。 |
| `SetCustomModBoxName` | 箱の名前を変える（50文字まで）。 |
| `ResetModBoxName` | 変えた名前を元に戻す。 |
| `SetCustomPlayerTooltipText` | 車に乗らずに近づいたときの説明文を変える（50文字まで）。 |
| `ResetPlayerTooltip` | 変えた説明文を元に戻す。 |

## 関連
- [vehicle_mod_box_settings](../vehicle_mod_box_settings/README.md)
- [vehicle_spawner_device](../vehicle_spawner_device/README.md)
