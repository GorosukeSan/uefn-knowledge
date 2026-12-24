# roly_poly_spawner_device

> 要約: ローリーポーリーをスポーンさせるデバイス。自動リスポーン、リスポーン遅延、無敵、最大体力、エネルギーなどを設定できる。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Device for spawning a Roly Poly
roly_poly_spawner_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Enable the spawner. While enabled, the spawner maintains at most one active Roly Poly.
    Enable<override>():void = external {}

    # Disable the spawner: dismiss the active Roly Poly (if 'DismissOnDisabled' is true) and prevent any further spawns.
    # Any pending respawn timers are cancelled.
    Disable<override>():void = external {}

    # Succeeds if the Spawner is enabled, fails if it's disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # If true, when a Roly Poly flees while the spawner is enabled, a new one will spawn after RespawnDelay.
    var AutomaticRespawn<public>:logic = external {}

    # Seconds to wait before respawning after a flee when AutomaticRespawn is true.
    var RespawnDelay<public>:float = external {}

    # If not Never, enabling the spawner immediately spawns a Roly Poly, IfNone will only spawn there is no active Roly Poly.
    var SpawnOnEnabled<public>:spawn_on_enable_behavior = external {}

    # If true, disabling the spawner immediately dismisses the active roly poly.
    var DismissOnDisabled<public>:logic = external {}

    # Determines if Roly Poly will take damage when hit.
    var Invulnerable<public>:logic = external {}

    # Determines how much damage the Roly Poly will take before fleeing.
    var MaxHealth<public>:float = external {}

    # Determines if the Roly Poly will get tired and leave after rolling around.
    var UnlimitedEnergy<public>:logic = external {}

    # Determines the amount of energy the Roly Poly will spawn with.
    var StartingEnergy<public>:float = external {}

    # Determines if the Roly Poly will curl up and hide when attacked.
    var CanBeFrightened<public>:logic = external {}

    # Determines if the Roly Poly will spawn in curled up.
    var StartFrightened<public>:logic = external {}

    # Determines if frightened Roly Poly will open up on its own.
    var SelfSootheEnabled<public>:logic = external {}

    # Determines the time in seconds that the Roly Poly will stay curled up and hide before opening up on its own.
    var SelfSootheTime<public>:float = external {}

    # Determines the time in seconds that the player needs to soothe the Roly Poly before it opens up.
    var SootheTime<public>:float = external {}

    # Determines if the Roly Poly will remove the player when it takes damage.
    var BuckPlayerWhenDamaged<public>:logic = external {}

    # Spawn a Roly Poly now. If one is active, dismiss it first, then spawn.
    # If the spawner is disabled, this call does nothing.
    Spawn<public>():void = external {}

    # Dismiss the active Roly Poly if present.
    # If 'AutomaticRespawn' is true, a respawn timer for 'RespawnDelay' seconds will be created.
    Dismiss<public>():void = external {}

    # Attempt to set 'agent' as the spawned Roly Poly's rider.
    Ride<public>(Agent:agent):void = external {}

    # Signaled when a Roly Poly is spawned or respawned by this device.
    SpawnEvent<public>:listenable(tuple()) = external {}

    # Signaled when a spawned Roly Poly flees.
    FleeEvent<public>:listenable(tuple()) = external {}

    # Signaled when an 'agent' enters a spawned Roly Poly.
    # Sends the 'agent' that entered the Roly Poly.
    RideEvent<public>:listenable(agent) = external {}

    # Signaled when an 'agent' exits a spawned Roly Poly.
    # Sends the 'agent' that exited the Roly Poly.
    DismountEvent<public>:listenable(agent) = external {}

    # Signaled when an 'agent' causes the spawned Roly Poly to curl up and hide.
    FrightenEvent<public>:listenable(?agent) = external {}

    # Signaled when an 'agent' causes the spawned Roly Poly to open up after being scared.
    SootheEvent<public>:listenable(?agent) = external {}

    GetActiveRolyPoly<public>()<transacts><decides>:?roly_poly = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `AutomaticRespawn` | `var AutomaticRespawn<public>:logic = external {}` | true なら、spawner が有効な間に Roly Poly が逃げると、RespawnDelay の後に新しい Roly Poly が出現する。 |
| `RespawnDelay` | `var RespawnDelay<public>:float = external {}` | AutomaticRespawn が true の場合に、逃げた後の再出現まで待つ秒数。 |
| `SpawnOnEnabled` | `var SpawnOnEnabled<public>:spawn_on_enable_behavior = external {}` | Never でなければ、spawner を有効化するとすぐに Roly Poly が出現する。IfNone は、活動中の Roly Poly がいない場合にだけ出現させる。 |
| `DismissOnDisabled` | `var DismissOnDisabled<public>:logic = external {}` | true なら、spawner を無効化すると活動中の Roly Poly がすぐに退去する。 |
| `Invulnerable` | `var Invulnerable<public>:logic = external {}` | Roly Poly が攻撃を受けてもダメージを受けるかどうかを決める。 |
| `MaxHealth` | `var MaxHealth<public>:float = external {}` | Roly Poly が逃げ出すまでに受けるダメージ量を決める。 |
| `UnlimitedEnergy` | `var UnlimitedEnergy<public>:logic = external {}` | Roly Poly が転がり回った後に疲れて去るかどうかを決める。 |
| `StartingEnergy` | `var StartingEnergy<public>:float = external {}` | Roly Poly が出現するときのエネルギー量を決める。 |
| `CanBeFrightened` | `var CanBeFrightened<public>:logic = external {}` | Roly Poly が攻撃されたときに丸まって隠れるかどうかを決める。 |
| `StartFrightened` | `var StartFrightened<public>:logic = external {}` | Roly Poly が丸まった状態で出現するかどうかを決める。 |
| `SelfSootheEnabled` | `var SelfSootheEnabled<public>:logic = external {}` | 怯えた Roly Poly が自分から丸まりを解くかどうかを決める。 |
| `SelfSootheTime` | `var SelfSootheTime<public>:float = external {}` | Roly Poly が丸まって隠れたまま、自分から丸まりを解くまでの時間（秒）を決める。 |
| `SootheTime` | `var SootheTime<public>:float = external {}` | Roly Poly が丸まりを解くまでに、プレイヤーがなだめる必要がある時間（秒）を決める。 |
| `BuckPlayerWhenDamaged` | `var BuckPlayerWhenDamaged<public>:logic = external {}` | Roly Poly がダメージを受けたときに、乗っているプレイヤーを降ろすかどうかを決める。 |
| `SpawnEvent` | `SpawnEvent<public>:listenable(tuple()) = external {}` | この device が Roly Poly を出現または再出現させたときに通知する。 |
| `FleeEvent` | `FleeEvent<public>:listenable(tuple()) = external {}` | 出現した Roly Poly が逃げたときに通知する。 |
| `RideEvent` | `RideEvent<public>:listenable(agent) = external {}` | 出現した Roly Poly に 'agent' が入ったときに通知する。Roly Poly に入った 'agent' を送る。 |
| `DismountEvent` | `DismountEvent<public>:listenable(agent) = external {}` | 出現した Roly Poly から 'agent' が出たときに通知する。Roly Poly から出た 'agent' を送る。 |
| `FrightenEvent` | `FrightenEvent<public>:listenable(?agent) = external {}` | 'agent' が原因で、出現した Roly Poly が丸まって隠れたときに通知する。 |
| `SootheEvent` | `SootheEvent<public>:listenable(?agent) = external {}` | 怯えた後の出現した Roly Poly を、'agent' が丸まりを解かせたときに通知する。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | スポナーを有効にする。有効な間、スポナーは最大1体のアクティブなローリーポリーを維持する。 |
| `Disable` | スポナーを無効にし、（`DismissOnDisabled` が `true` なら）アクティブなローリーポリーを解除して、以降のスポーンを止める。保留中のリスポーンタイマーもキャンセルされる。 |
| `IsEnabled` | スポナーが有効なら成功し、無効なら失敗する。失敗することがある（`<decides>`）。 |
| `Spawn` | ローリーポリーを今すぐスポーンする。すでにアクティブなものがいれば先に解除してからスポーンする。スポナーが無効の場合は何もしない。 |
| `Dismiss` | アクティブなローリーポリーがいれば解除する。`AutomaticRespawn` が `true` なら、`RespawnDelay` 秒のリスポーンタイマーが作られる。 |
| `Ride` | `Agent` を、スポーンしたローリーポリーの乗り手にしようと試みる。 |
| `GetActiveRolyPoly` | 現在アクティブなローリーポリーを `?roly_poly` として返す。失敗することがある（`<decides>`）。 |
