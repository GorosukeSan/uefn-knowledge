# vehicle_mod_box_spawner_device

> 要約: 車両 MOD の入った箱を出すデバイス。車両で箱に当たると MOD が付く。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ModBoxOverallSettings` | `var<private> ModBoxOverallSettings<public>:vehicle_mod_box_settings = external {}` | *Overall Visual Style* の独自設定を保持する。個別に設定・取得できる。 |
| `ModBoxCustomListSettings` | `var<private> ModBoxCustomListSettings<public>:[]vehicle_mod_box_settings = external {}` | device のカスタムリストの項目ごとの独自設定を持つ配列。インデックス `0` は Custom List Mod 1、インデックス `1` は Custom List Mod 2 に対応し、以降も同様。配列の各項目の内容は個別に設定・取得できる。*Possible Mods* が `Custom List` に設定されていなければ、この配列は空になる。 |
| `BoxSpawnedEvent` | `BoxSpawnedEvent<public>:listenable(int) = external {}` | mod box が出現するたびに発生する。device のリスト内で選ばれた mod のインデックス `int`（Custom List Mod 1 が `0`）を返す。*Possible Mods* が `Custom List` に設定されていなければ、`int` は `-1` になる。 |
| `BoxDestroyedEvent` | `BoxDestroyedEvent<public>:listenable(tuple(?agent, int)) = external {}` | mod が適用されたかどうかに関係なく、mod box が破壊されるたびに発生する。tuple を返す。0: このイベントを起こした `agent`（該当する場合）。1: device のリスト内で選ばれた mod のインデックス `int`（Custom List Mod 1 が `0`）。*Possible Mods* が `Custom List` に設定されていなければ、`int` は `-1` になる。 |
| `ModAppliedEvent` | `ModAppliedEvent<public>:listenable(tuple(?agent, fort_vehicle, int)) = external {}` | mod が乗り物に適用されるたびに発生する。tuple を返す。0: 乗り物を運転している `agent`（該当する場合）。1: mod が適用された `fort_vehicle`。2: device のリスト内で選ばれた mod のインデックス `int`（Custom List Mod 1 が `0`）。*Possible Mods* が `Custom List` に設定されていなければ、`int` は `-1` になる。 |
| `ModApplyFailedEvent` | `ModApplyFailedEvent<public>:listenable(tuple(?agent, fort_vehicle, int)) = external {}` | mod の乗り物への適用に失敗するたびに発生する。tuple を返す。0: 乗り物を運転している `agent`（該当する場合）。1: mod の適用に失敗した `fort_vehicle`。2: device のリスト内で選ばれた mod のインデックス `int`（Custom List Mod 1 が `0`）。*Possible Mods* が `Custom List` に設定されていなければ、`int` は `-1` になる。 |
| `NoModEvent` | `NoModEvent<public>:listenable(tuple(?agent, fort_vehicle, int)) = external {}` | カスタムリストの `No Mod` 項目が乗り物に適用されようとするたびに発生する。tuple を返す。0: 乗り物を運転している `agent`（該当する場合）。1: 箱を壊した `fort_vehicle`。2: device のリスト内の該当する `No Mod` 項目のインデックス `int`（Custom List Mod 1 が `0`）。 |
| `ModApplyOverriddenEvent` | `ModApplyOverriddenEvent<public>:listenable(tuple(?agent, fort_vehicle, int)) = external {}` | ModAppliedEvent が上書きされている場合（`SetOverrideModApplyEvent` を参照）、mod box を壊すと `ModAppliedEvent`、`ModApplyFailEvent`、`NoModEvent` の代わりにこれが発生する。tuple を返す。0: 乗り物を運転している `agent`（該当する場合）。1: mod を適用しようとする `fort_vehicle`。2: device のリスト内で選ばれた mod のインデックス `int`（Custom List Mod 1 が `0`）。*Possible Mods* が `Custom List` に設定されていなければ、`int` は `-1` になる。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | デバイスを有効にする。 |
| [Disable](Disable.md) | デバイスを無効にする。 |
| `IsEnabled` | デバイスが有効なら成功する。 |
| [SpawnBox](SpawnBox.md) | 箱を出す（BoxSpawnedEvent に箱の MOD 番号が届く）。 |
| [DespawnBox](DespawnBox.md) | 出ている箱を消す。BoxDestroyedEvent は出ない。 |
| [IsSpawned](IsSpawned.md) | 箱が出ていれば成功する。 |
| [GetSpawnCount](GetSpawnCount.md) | 箱を出した回数を返す。 |
| [StartSpawnTimer](StartSpawnTimer.md) | 箱を出すまでのタイマーを始める。 |
| [GetInitialSpawnTimerLength](GetInitialSpawnTimerLength.md) | 最初に箱が出るまでの秒数を返す。 |
| [SetInitialSpawnTimer](SetInitialSpawnTimer.md) | 最初に箱が出るまでの秒数を設定する。 |
| [GetRespawnTimerLength](GetRespawnTimerLength.md) | 箱が出直すまでの秒数を返す。 |
| [SetRespawnTimer](SetRespawnTimer.md) | 箱が消えてから次に出るまでの秒数を設定する。 |
| [GetActiveTimerRemaining](GetActiveTimerRemaining.md) | 動いているタイマーの残り秒数を返す。 |
| [GetCurrentIndex](GetCurrentIndex.md) | 今の MOD の番号を返す。 |
| [IsValidIndex](IsValidIndex.md) | その番号の MOD が使えるなら成功する。 |
| [SpawnLastChosenMod](SpawnLastChosenMod.md) | 最後に選ばれた MOD の箱を出す。 |
| [CycleToPreviousValidIndex](CycleToPreviousValidIndex.md) | 前の使える MOD 番号へ戻す。 |
| [CycleToNextValidIndex](CycleToNextValidIndex.md) | 次の使える MOD 番号へ進める。 |
| [SetNextModIndex](SetNextModIndex.md) | 次に出す箱の MOD 番号を決める。 |
| [SpawnModBoxByIndex](SpawnModBoxByIndex.md) | 番号を指定して箱を出す。 |
| [TryApplyModByAgent](TryApplyModByAgent.md) | agent が乗っている車両に MOD を付ける。乗っていなければ失敗する。 |
| [TryApplyModByVehicle](TryApplyModByVehicle.md) | 番号の MOD を車両に直接付ける。付けられなければ失敗。 |
| [SetOverrideModApplyEvent](SetOverrideModApplyEvent.md) | true にすると MOD を付ける代わりに ModApplyOverriddenEvent だけが出る。 |
| `SetCustomModBoxName` | 箱に出す名前を変える。 |
| `ResetModBoxName` | 箱の名前を元に戻す。 |
| `SetCustomPlayerTooltipText` | プレイヤーに出す説明文を変える。 |
| `ResetPlayerTooltip` | プレイヤーに出す説明文を元に戻す。 |

## 実機での挙動
- v44.00: `置いたままの状態（有効・出現・番号・出現回数・タイマー）` → `enabled=true spawned=true index=-1 count=1 initial=0.000000 respawn=30.000000 timer=0.000000`
<!-- CHK:BEGIN -->
