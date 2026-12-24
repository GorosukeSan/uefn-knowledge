# bank_vault_interface

> 要約: 金庫の開閉シーケンスを扱うインターフェース。`enableable` を継承し、開始や開放などのイベントを持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
bank_vault_interface<public> := interface<epic_internal>(enableable):
    # Triggers when the vault sequence is started by a player or event.
    #  * Sends the `agent` that triggered this event, if applicable.
    StartSequenceEvent<public>:listenable(?agent)

    # Triggers when the vault is opened either by the destruction of its weakpoints or by an event.
    #  * Sends the last `agent` that damaged a weakpoint or the `agent` that started the sequence if no external damage was done or none if the sequence was triggered by a function.
    OpenEvent<public>:listenable(?agent)

    # Triggers when a weakpoint is activated. The weakpoint will begin to glow, but does not become vulnerable until a subsequent `WeakpointVulnerableEvent`.
    #  * Sends the `agent` that activated the vault or none if the sequence was triggered by a function, and the `int` index of the weakpoint from 0-4, in order of activation.
    ActivateWeakpointEvent<public>:listenable(tuple(?agent, int))

    # Triggers when a weakpoint becomes vulnerable.
    #  * Sends the `agent` that activated the vault or none if the sequence was triggered by a function, and the `int` index of the weakpoint from 0-4, in order of activation.
    WeakpointVulnerableEvent<public>:listenable(tuple(?agent, int))

    # Triggers when a weakpoint is destroyed.
    #  * Sends the last `agent` that damaged the weakpoint or the `agent` that started the sequence if no external damage was done or none if the sequence was triggered by a function, and the `int` index of the weakpoint from 0-4, in order of activation.
    DestroyWeakpointEvent<public>:listenable(tuple(?agent, int))

    # Destroys the remaining weakpoints and opens the vault door. Requires the device to be enabled.
    ForceOpen<public>():void

    # Begin the sequence of events to open the vault door without thermite, or unpauses the sequence if it was paused. Requires the device to be enabled. Weakpoints can only be damaged while the vault sequence is active.
    StartSequence<public>():void

    # Disable the weakpoint vulnerability and freeze the progress of each one. Weakpoints can only be damaged while the vault sequence is active.
    PauseSequence<public>():void

    # Restores vault to default state, deactivates the device, and heals all weakpoints to max health. Requires the device to be enabled.
    (/Fortnite.com/Devices/bank_vault_interface:)Reset<public>():void

    # Whether the vault sequence is currently active and not paused.
    IsSequenceActive<public>()<transacts><decides>:void

    # Whether the player needs thermite when interacting with the door to start the vault opening sequence.
    var RequireThermite<public>:logic

    # Damage dealt to the active weakpoint each second. Negative numbers heal the weakpoint. Weakpoints can only be damaged while the vault sequence is active.
    var WeakpointDamagePerSecond<public>:float

    # Whether the weakpoint takes damage from weapons and items while vault sequence is active.
    var WeakpointTakesExternalDamage<public>:logic

    # Destroy the active weakpoint. Requires the device to be enabled. Must have active weakpoint.
    DestroyActiveWeakpoint<public>():void

    # Restores the active weakpoint to full health. Requires the device to be enabled. Must have active weakpoint.
    RestoreActiveWeakpoint<public>():void

    # Gets the active weakpoint's index starting at `0`, regardless of device's enabled state. Returns false if there is no active weakpoint, such as when the sequence is not active or directly after a weakpoint is destroyed.
    GetActiveWeakpointIndex<public>()<transacts><decides>:int

    # Gets the total number of weakpoints.
    GetWeakpointCount<public>():int

    # Get active weakpoint's health. If there is no active weakpoint, returns false.
    GetActiveWeakpointHealth<public>()<transacts><decides>:float

    # Set active weakpoint's health. Setting it to `0.0` or false will destroy the weakpoint. Clamps to maximum of WeakpointMaxHealth.
    SetActiveWeakpointHealth<public>(newHealth:float):void

    # The max health of this device's weakpoints.
    var<internal> MaxWeakpointHealth<public>:float
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `StartSequenceEvent` | `StartSequenceEvent<public>:listenable(?agent)` | プレイヤーまたは event によって金庫の開放シーケンスが開始されたときに発火する。該当する場合は、この event を引き起こした `agent` を渡す。 |
| `OpenEvent` | `OpenEvent<public>:listenable(?agent)` | 弱点の破壊または event によって金庫が開いたときに発火する。最後に弱点にダメージを与えた `agent` を渡す。外部からのダメージがなければシーケンスを開始した `agent` を渡し、シーケンスが関数で開始された場合は none を渡す。 |
| `ActivateWeakpointEvent` | `ActivateWeakpointEvent<public>:listenable(tuple(?agent, int))` | 弱点が起動したときに発火する。弱点は光り始めるが、続く `WeakpointVulnerableEvent` まではダメージを受け付けない。金庫を起動した `agent`（シーケンスが関数で開始された場合は none）と、弱点の `int` インデックス（起動順に 0〜4）を渡す。 |
| `WeakpointVulnerableEvent` | `WeakpointVulnerableEvent<public>:listenable(tuple(?agent, int))` | 弱点がダメージを受け付ける状態になったときに発火する。金庫を起動した `agent`（シーケンスが関数で開始された場合は none）と、弱点の `int` インデックス（起動順に 0〜4）を渡す。 |
| `DestroyWeakpointEvent` | `DestroyWeakpointEvent<public>:listenable(tuple(?agent, int))` | 弱点が破壊されたときに発火する。最後に弱点にダメージを与えた `agent`（外部からのダメージがなければシーケンスを開始した `agent`、シーケンスが関数で開始された場合は none）と、弱点の `int` インデックス（起動順に 0〜4）を渡す。 |
| `RequireThermite` | `var RequireThermite<public>:logic` | 金庫の開放シーケンスを始めるためにドアを操作するとき、プレイヤーにテルミットが必要かどうか。 |
| `WeakpointDamagePerSecond` | `var WeakpointDamagePerSecond<public>:float` | 起動中の弱点に毎秒与えるダメージ。負の値は弱点を回復する。弱点にダメージを与えられるのは、金庫のシーケンスが作動している間だけである。 |
| `WeakpointTakesExternalDamage` | `var WeakpointTakesExternalDamage<public>:logic` | 金庫のシーケンスが作動している間、弱点が武器やアイテムからダメージを受けるかどうか。 |
| `MaxWeakpointHealth` | `var<internal> MaxWeakpointHealth<public>:float` | この device の弱点の最大体力。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [ForceOpen](ForceOpen.md) | 残りのウィークポイントを破壊して金庫の扉を開ける。デバイスが有効である必要がある。 |
| [StartSequence](StartSequence.md) | サーマイトなしで金庫の扉を開けるシーケンスを開始する。一時停止中なら再開する。デバイスが有効である必要がある。 |
| [PauseSequence](PauseSequence.md) | ウィークポイントのダメージ判定を無効にして各進行を固定する。ウィークポイントはシーケンスがアクティブな間のみダメージを受ける。 |
| [Reset](Reset.md) | 金庫を既定の状態に戻し、デバイスを非アクティブ化して全ウィークポイントを最大体力まで回復する。デバイスが有効である必要がある。 |
| [IsSequenceActive](IsSequenceActive.md) | 金庫のシーケンスが進行中で、一時停止していなければ成功する（`<decides>`）。 |
| [DestroyActiveWeakpoint](DestroyActiveWeakpoint.md) | アクティブなウィークポイントを破壊する。デバイスが有効で、アクティブなウィークポイントが必要。 |
| [RestoreActiveWeakpoint](RestoreActiveWeakpoint.md) | アクティブなウィークポイントを全回復する。デバイスが有効で、アクティブなウィークポイントが必要。 |
| [GetActiveWeakpointIndex](GetActiveWeakpointIndex.md) | アクティブなウィークポイントのインデックス（0始まり）を返す。デバイスの有効状態に関係なく取得でき、アクティブなものがなければ失敗する（`<decides>`）。 |
| [GetWeakpointCount](GetWeakpointCount.md) | ウィークポイントの総数を返す。 |
| [GetActiveWeakpointHealth](GetActiveWeakpointHealth.md) | アクティブなウィークポイントの体力を `float` で返す。アクティブなものがなければ失敗する（`<decides>`）。 |
| [SetActiveWeakpointHealth](SetActiveWeakpointHealth.md) | アクティブなウィークポイントの体力を設定する。`0.0` または false で破壊され、`WeakpointMaxHealth` が上限になる。 |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
