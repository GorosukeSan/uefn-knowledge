# bank_vault_device

> 要約: 手順を始めると弱点が順に出て、全部壊すと開く金庫の扉。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# A vault door that requires a start of a sequence to damage a number of weakpoints to open.
bank_vault_device<public> := class<concrete><final>(creative_device_base, bank_vault_interface):
    # Enable the device.
    Enable<override>():void = external {}

    # Disable the device. Pauses vault sequence.
    Disable<override>():void = external {}

    # Succeeds if the device is enabled, fails if it's disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Triggers when the vault sequence is started by a player or event.
    #  * Sends the `agent` that triggered this event, if applicable.
    StartSequenceEvent<override>:listenable(?agent) = external {}

    # Triggers when the vault is opened either by the destruction of its weakpoints or by an event.
    #  * Sends the last `agent` that damaged a weakpoint or the `agent` that started the sequence if no external damage was done or none if the sequence was triggered by a function.
    OpenEvent<override>:listenable(?agent) = external {}

    # Triggers when a weakpoint is activated. The weakpoint will begin to glow, but does not become vulnerable until a subsequent `WeakpointVulnerableEvent`.
    #  * Sends the `agent` that activated the vault or none if the sequence was triggered by a function, and the `int` index of the weakpoint from 0-4, in order of activation.
    ActivateWeakpointEvent<override>:listenable(tuple(?agent, int)) = external {}

    # Triggers when a weakpoint becomes vulnerable.
    #  * Sends the `agent` that activated the vault or none if the sequence was triggered by a function, and the `int` index of the weakpoint from 0-4, in order of activation.
    WeakpointVulnerableEvent<override>:listenable(tuple(?agent, int)) = external {}

    # Triggers when a weakpoint is destroyed.
    #  * Sends the last `agent` that damaged the weakpoint or the `agent` that started the sequence if no external damage was done or none if the sequence was triggered by a function, and the `int` index of the weakpoint from 0-4, in order of activation.
    DestroyWeakpointEvent<override>:listenable(tuple(?agent, int)) = external {}

    # Destroys the remaining weakpoints and opens the vault door. Requires the device to be enabled.
    ForceOpen<override>():void = external {}

    # Begin the sequence of events to open the vault door without thermite, or unpauses the sequence if it was paused. Requires the device to be enabled. Weakpoints can only be damaged while the vault sequence is active.
    StartSequence<override>():void = external {}

    # Disable the weakpoint vulnerability and freeze the progress of each one. Weakpoints can only be damaged while the vault sequence is active.
    PauseSequence<override>():void = external {}

    # Restores vault to default state, deactivates the device, and heals all weakpoints to max health. Requires the device to be enabled.
    (/Fortnite.com/Devices/bank_vault_interface:)Reset<override>():void = external {}

    # Whether the vault sequence is currently active and not paused.
    IsSequenceActive<override>()<transacts><decides>:void = external {}

    # Whether the player needs thermite when interacting with the door to start the vault opening sequence.
    var RequireThermite<override>:logic = external {}

    # Damage dealt to the active weakpoint each second. Negative numbers heal the weakpoint. Weakpoints can only be damaged while the vault sequence is active.
    var WeakpointDamagePerSecond<override>:float = external {}

    # Whether the weakpoint takes damage from weapons and items while vault sequence is active.
    var WeakpointTakesExternalDamage<override>:logic = external {}

    # Destroy the active weakpoint. Requires the device to be enabled. Must have active weakpoint.
    DestroyActiveWeakpoint<override>():void = external {}

    # Restores the active weakpoint to full health. Requires the device to be enabled. Must have active weakpoint.
    RestoreActiveWeakpoint<override>():void = external {}

    # Gets the active weakpoint's index starting at `0`, regardless of device's enabled state. Returns false if there is no active weakpoint, such as when the sequence is not active or directly after a weakpoint is destroyed.
    GetActiveWeakpointIndex<override>()<transacts><decides>:int = external {}

    # Gets the total number of weakpoints.
    GetWeakpointCount<override>():int = external {}

    # Get active weakpoint's health. If there is no active weakpoint, returns false.
    GetActiveWeakpointHealth<override>()<transacts><decides>:float = external {}

    # Set active weakpoint's health. Setting it to `0.0` will destroy the weakpoint. Clamps to maximum of WeakpointMaxHealth.
    SetActiveWeakpointHealth<override>(NewHealth:float):void = external {}

    # The max health of this device's weakpoints.
    var MaxWeakpointHealth<override>:float = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `StartSequenceEvent` | `StartSequenceEvent<override>:listenable(?agent) = external {}` | プレイヤーまたは event によって金庫の開放シーケンスが開始されたときに発火する。該当する場合は、この event を引き起こした `agent` を渡す。 |
| `OpenEvent` | `OpenEvent<override>:listenable(?agent) = external {}` | 弱点の破壊または event によって金庫が開いたときに発火する。最後に弱点にダメージを与えた `agent` を渡す。外部からのダメージがなければシーケンスを開始した `agent` を渡し、シーケンスが関数で開始された場合は none を渡す。 |
| `ActivateWeakpointEvent` | `ActivateWeakpointEvent<override>:listenable(tuple(?agent, int)) = external {}` | 弱点が起動したときに発火する。弱点は光り始めるが、続く `WeakpointVulnerableEvent` まではダメージを受け付けない。金庫を起動した `agent`（シーケンスが関数で開始された場合は none）と、弱点の `int` インデックス（起動順に 0〜4）を渡す。 |
| `WeakpointVulnerableEvent` | `WeakpointVulnerableEvent<override>:listenable(tuple(?agent, int)) = external {}` | 弱点がダメージを受け付ける状態になったときに発火する。金庫を起動した `agent`（シーケンスが関数で開始された場合は none）と、弱点の `int` インデックス（起動順に 0〜4）を渡す。 |
| `DestroyWeakpointEvent` | `DestroyWeakpointEvent<override>:listenable(tuple(?agent, int)) = external {}` | 弱点が破壊されたときに発火する。最後に弱点にダメージを与えた `agent`（外部からのダメージがなければシーケンスを開始した `agent`、シーケンスが関数で開始された場合は none）と、弱点の `int` インデックス（起動順に 0〜4）を渡す。 |
| `RequireThermite` | `var RequireThermite<override>:logic = external {}` | 金庫の開放シーケンスを始めるためにドアを操作するとき、プレイヤーにテルミットが必要かどうか。 |
| `WeakpointDamagePerSecond` | `var WeakpointDamagePerSecond<override>:float = external {}` | 起動中の弱点に毎秒与えるダメージ。負の値は弱点を回復する。弱点にダメージを与えられるのは、金庫のシーケンスが作動している間だけである。 |
| `WeakpointTakesExternalDamage` | `var WeakpointTakesExternalDamage<override>:logic = external {}` | 金庫のシーケンスが作動している間、弱点が武器やアイテムからダメージを受けるかどうか。 |
| `MaxWeakpointHealth` | `var MaxWeakpointHealth<override>:float = external {}` | この device の弱点の最大体力。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | デバイスを有効にする。 |
| [Disable](Disable.md) | デバイスを無効にする（無効中は手順を始められない）。 |
| `IsEnabled` | デバイスが有効なら成功する。 |
| [ForceOpen](ForceOpen.md) | 残りの弱点を壊して扉を開ける（OpenEvent）。 |
| [StartSequence](StartSequence.md) | 金庫を開ける手順を始める（止めていれば再開する）。 |
| [PauseSequence](PauseSequence.md) | 手順を止める（弱点にダメージが入らなくなる）。 |
| [Reset](Reset.md) | 金庫を最初の状態に戻す。手順は止まり、弱点の番号は無しになるが、デバイスは有効のまま。 |
| [IsSequenceActive](IsSequenceActive.md) | 手順が進行中（止めていない）なら成功する。 |
| [DestroyActiveWeakpoint](DestroyActiveWeakpoint.md) | 今の弱点を壊す（DestroyWeakpointEvent）。 |
| [RestoreActiveWeakpoint](RestoreActiveWeakpoint.md) | 今の弱点の体力を満タンに戻す。 |
| [GetActiveWeakpointIndex](GetActiveWeakpointIndex.md) | 今の弱点の番号（0 から）を返す。無ければ失敗。 |
| [GetWeakpointCount](GetWeakpointCount.md) | 弱点の総数を返す。 |
| [GetActiveWeakpointHealth](GetActiveWeakpointHealth.md) | 今の弱点の体力を返す。無ければ失敗。 |
| [SetActiveWeakpointHealth](SetActiveWeakpointHealth.md) | 今の弱点の体力を設定する（0 で壊れる。最大体力で頭打ち）。 |

## 実機での挙動
- v44.00: `置いたままの状態と設定値` → `enabled=true weakpoints=5 sequence=false thermite=true dps=25.000000 maxWeakHealth=750.000000`
<!-- CHK:BEGIN -->
