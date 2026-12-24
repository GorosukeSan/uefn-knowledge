# hive_stash_device

> 要約: 中に何かが入っているかもしれない、奇妙な有機物のデバイス。`enableable` と `healthful` を実装する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `OpenEvent` | `OpenEvent<public>:listenable(?agent) = external {}` | hive stashが開けられるたびに発生し、該当する場合は引き起こした`agent`を返す。 |
| `RescueEvent` | `RescueEvent<public>:listenable(agent) = external {}` | `agent`が救出されるたびに発生する。spawnerとリンクしたhive stashが開いた場合と、閉じているhive stashに`RescueAgent`を呼んだ場合がある。* 救出された`agent`を返す。 |
| `RescueAnimationEndEvent` | `RescueAnimationEndEvent<public>:listenable(agent) = external {}` | 救出アニメーションが終わったときに発生する。* 救出された`agent`を返す。 |
| `ShouldKeepLinkOnReset` | `var ShouldKeepLinkOnReset<public>:logic = external {}` | `Reset`を呼んだときに、spawnerとのリンクを保つか消すかを決める。リンクは`ClearSpawnerLink`でいつでも消せる。* 標準は`true`。 |
| `ShouldPlayRescuedAnimation` | `var ShouldPlayRescuedAnimation<public>:logic = external {}` | 登録されたデータから出現したか、`FreeAgent`でテレポートされた`agent`が、hive stashから降りる短いアニメーションを再生するかどうか。* 平均的なプレイヤーの骨格以外では、アニメーションが正しく動かない場合がある。* 標準は`true`。 |
| `CanBeDamaged` | `var CanBeDamaged<public>:logic = external {}` | hive stashがダメージを受けるかどうか。* 標準は`true`。 |
| `CanDropItems` | `var CanDropItems<public>:logic = external {}` | 開いたときにhive stashがアイテムを落とすかどうか。`agent`の救出と同時に起こることもある。* 標準は`true`。 |
| `InteractTextOverride` | `var InteractTextOverride<public>:message = external {}` | 設定した場合、hive stashが閉じているときのインタラクトで表示される文字を上書きする。 |
| `HiveStashStyle` | `var HiveStashStyle<public>:hive_stash_style = external {}` | プレイヤーから見えるhive stashの中身と、インタラクトの文字を決める。開いたときに中から出てくるものには影響しない。詳しくは`SetLinkedSpawner`と`SetLinkedSpawnerFromAgent`を参照。* `Empty`は何も表示せず、`Break Open`と出る。* `Loot`は宝箱を表示し、`Break Open`と出る。* `Trapped`は浮かぶキャラクターを表示し、`Rescue`と出る。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | デバイスを有効にし、プレイヤーが操作できるようにする。 |
| `Disable` | デバイスを無効にし、プレイヤーが操作できないようにする。ダメージによる体力や状態の変化は引き続き適用される。 |
| `IsEnabled` | デバイスが有効なら成功し、無効なら失敗する（`<decides>`）。 |
| `GetHealth` | デバイスの現在の体力を返す。 |
| `SetHealth` | デバイスの現在の体力を設定する。 |
| `GetMaxHealth` | デバイスの現在の最大体力を返す。 |
| `SetMaxHealth` | デバイスの現在の最大体力を設定する。 |
| [SetLinkedSpawnerFromAgent](SetLinkedSpawnerFromAgent.md) | `Agent`が`guard_spawner_device`または`npc_spawner_device`から生まれていれば、そのスポナーにハイブスタッシュを紐づける。既存の紐づけは上書きされる。失敗することがある（`<decides>`）。 |
| `SetLinkedSpawner` | ハイブスタッシュを`guard_spawner_device`または`npc_spawner_device`に紐づける。既存の紐づけは上書きされる。開いたときにそのスポナーを作動させ、出てきた`agent`を救出する。 |
| `ClearSpawnerLink` | ハイブスタッシュとスポナーデバイスの紐づけを解除する。 |
| `HasLinkedSpawner` | スポナーが紐づけられていれば成功し、なければ失敗する（`<decides>`）。 |
| `Open` | ハイブスタッシュを開く。スポナーが紐づいていればそれを作動させ、出てきた`agent`を救出する。`ShouldPlayRescuedAnimation`が`true`なら、救出時に降りるアニメーションを再生する。 |
| `IsOpen` | ハイブスタッシュが開いていれば成功し、そうでなければ失敗する（`<decides>`）。 |
| [RescueAgent](RescueAgent.md) | `Agent`をハイブスタッシュへテレポートする。`ShouldPlayRescuedAnimation`が`true`なら降りるアニメーションを再生する。閉じている場合は、紐づいたスポナーを無視して先に破裂して開く（紐づけは解除されない）。 |
| `Reset` | ハイブスタッシュをリセットする。閉じて体力を全回復し、`ShouldPlayRescuedAnimation`・`CanBeDamaged`・`CanDropItems`・`InteractTextOverride`・`HiveStashStyle`を初期値に戻す。 |
